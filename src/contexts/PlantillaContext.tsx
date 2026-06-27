import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { nocoDBService } from "@/services/apiService";

export interface Servicio {
  titulo: string;
  descripcion: string;
}

export interface Caso {
  label: string;
  antes: string;
  despues: string;
}

export interface InformacionWeb {
  titulosSubtitulos: { titulo: string; subtitulo: string }[];
  telefonoPrincipal: string;
  servicios: Servicio[];
  casos: Caso[];
  galeria: string[];
  galeriaProfesional: string[];
  galeriaPanel: string[];
}

export interface Plantilla {
  Title: string;
  informacionDelaWeb: InformacionWeb;
  CreatedAt: string;
  UpdatedAt: string | null;
}

export interface TituloSubtitulo {
  titulo: string;
  subtitulo: string;
}

interface PlantillaContextValue {
  plantilla: Plantilla | null;
  titulosSubtitulos: TituloSubtitulo[];
  servicios: Servicio[];
  casos: Caso[];
  galeria: string[];
  galeriaProfesional: string[];
  galeriaPanel: string[];
  telefono: string;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const PlantillaContext = createContext<PlantillaContextValue | undefined>(undefined);

const TABLE_PLANTILLAS = import.meta.env.VITE_TABLE_PLANTILLAS || "";

export const usePlantilla = () => {
  const context = useContext(PlantillaContext);
  if (!context) {
    throw new Error("usePlantilla debe usarse dentro de PlantillaProvider");
  }
  return context;
};

interface PlantillaProviderProps {
  children: ReactNode;
}

export const PlantillaProvider = ({ children }: PlantillaProviderProps) => {
  const [plantilla, setPlantilla] = useState<Plantilla | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  const fetchPlantillas = useCallback(async () => {
    if (!TABLE_PLANTILLAS) {
      setLoading(false);
      setError("VITE_TABLE_PLANTILLAS no está configurado");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await nocoDBService.getRecords<{ records: { fields: Plantilla }[] }>(TABLE_PLANTILLAS);
      const records = data.records.map((record) => record.fields);
      const lastRecord = records[records.length - 1] || null;
      setPlantilla(lastRecord);
      console.log("[PlantillaContext] Última plantilla cargada:", lastRecord);
    } catch (err) {
      console.error("[PlantillaContext] Error:", err);
      setError("No se pudieron cargar los datos de la plantilla");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlantillas();
  }, [fetchPlantillas, retry]);

  const refetch = useCallback(() => setRetry((prev) => prev + 1), []);

  const value: PlantillaContextValue = {
    plantilla,
    titulosSubtitulos: plantilla?.informacionDelaWeb?.titulosSubtitulos || [],
    servicios: plantilla?.informacionDelaWeb?.servicios || [],
    casos: plantilla?.informacionDelaWeb?.casos || [],
    galeria: plantilla?.informacionDelaWeb?.galeria || [],
    galeriaProfesional: plantilla?.informacionDelaWeb?.galeriaProfesional || [],
    galeriaPanel: plantilla?.informacionDelaWeb?.galeriaPanel || [],
    telefono: plantilla?.informacionDelaWeb?.telefonoPrincipal || "",
    loading,
    error,
    refetch,
  };

  return <PlantillaContext.Provider value={value}>{children}</PlantillaContext.Provider>;
};

export const formatPhoneForWhatsApp = (phone: string): string => {
  return phone.replace(/\D/g, "");
};

export const formatPhoneForDisplay = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 9) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
};

export default PlantillaContext;

import VideoPresentation from '@/components/VideoPresentation';
import SeoHead from '@/components/SeoHead';

const Video = () => {
  return (
    <>
      <SeoHead
        title="Tu Web con IA en 24 horas · $490.000 CLP | CrealoconIA"
        description="Mira cómo funciona tu sitio web con IA en 24 horas por $490.000 CLP, pago único. Incluye 4 asistentes, dominio y primer año de hosting y mantención. Renovación anual: $245.000."
        path="/video"
      />
      <VideoPresentation />
    </>
  );
};

export default Video;

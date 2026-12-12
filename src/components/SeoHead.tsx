import { Helmet } from "react-helmet-async";
import shareImage from "@/assets/crealoconia-oferta.png.asset.json";

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
}

const SITE = "https://crealoconia.lovable.app";

const SeoHead = ({ title, description, path }: SeoHeadProps) => {
  const url = `${SITE}${path}`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE}${shareImage.url}`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="CrealoconIA: tu sitio web con IA en 24 horas por $490.000 CLP, pago único." />
      <meta name="twitter:image" content={`${SITE}${shareImage.url}`} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default SeoHead;
import type { FeatureProps } from "./feature";

/** Section affichée sur la page d'accueil */
export interface HomeItemProps {
  id: number;
  className: string;
  title: string;
  name?: string;
  slug?: string;
  bookTestDrive?: string;
  bookTestDriveSlug: string;
  buttonDarkText?: string;
  buttonLightText?: string;
  buttonTransparent?: string;
  technicalDescription?: {
    title: string;
    description: string;
    features?: FeatureProps[];
  };
  images: {
    homeBackgroundDesktop: string;
    homeBackgroundMobile: string;
    testdriveModel?: string;
    detailBackgroundModel: {
      mainModel: string;
      mainModelMobile?: string;
      energyImage?: string;
      techModel: string;
      orderModel?: string;
    };
  };
  details?: {
    id: number;
    name: string;
    value: string;
  }[];
}

/** Section qui possède aussi sa page de détail */
export type ModelProps = HomeItemProps &
  Required<
    Pick<HomeItemProps, "name" | "slug" | "technicalDescription" | "details">
  >;

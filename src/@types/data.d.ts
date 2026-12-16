import type { HomeItemProps } from "./model";

interface LinkProps {
  name: string;
  slug: string;
}

export interface HomeProps {
  data: {
    items: HomeItemProps[];
    assistance: LinkProps;
    shop: LinkProps;
    account: LinkProps;
    menu: (LinkProps & { id: number })[];
  };
}

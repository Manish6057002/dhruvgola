export type MenuItem = {
    label: string;
    href: string;
    subMenu?: MenuItem[];
};

export const menuList: MenuItem[] = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "About Me",
        href: "/#about",
    },
    {
        label: "Portfolio",
        href: "/#portfolio",
    },
    {
        label: "Contact",
        href: "/#contact",
    },
];

const menuListDark: MenuItem[] = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "About Me",
        href: "/#about",
    },
    {
        label: "Portfolio",
        href: "/#portfolio",
    },
    {
        label: "Contact",
        href: "/#contact",
    },
];

export default menuListDark;
export { menuListDark };

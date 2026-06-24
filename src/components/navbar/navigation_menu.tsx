"use client"
import Link  from "next/link";
import { usePathname } from "next/navigation";
type NavigationMenuType = {
    path: string;
    name: string;
};
const menuObject: NavigationMenuType[] = [
    {
        path: "/",
        name: "Home",
    },
    {
        path: "/about",
        name: "About",
    },
    {
        path: "/about/team",
        name: "Team",
    },
    {
        path: "/products",
        name: "Products",
    },
    {
        path: "/form",
        name: "Form",
    },
    {
        path: "/login",
        name: "Login",
    },
    {
        path: "/user",
        name: "User",
    },
];


export default function NavigationMenu(){
    const pathName = usePathname();
    return(
        <nav className="px-5​ py-3 bg-gray-100 flex gap-5">
            {menuObject.map((menu)=>{
                const isActive =
                menu.path ==="/"
                ? pathName === menu.path
                :pathName === menu.path || pathName.startsWith(`${menu.path}`);
                return(
                <Link
                    key={menu.path}
                    className={
                        pathName === menu.path
                        ? "bg-amber-100 font-bold  rounded"
                        : "text-gray-600 hover:text-black"
                    }
                    href={menu.path}
                >
                    {menu.name}
                </Link>
                );
            })}
        </nav>
    );
}
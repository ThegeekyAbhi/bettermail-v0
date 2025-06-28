import React, { useState } from "react";
import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    MobileNavHeader,
    MobileNavMenu,
    MobileNavToggle,
    NavbarButton
} from "./resizable-navbar";
import { ModeToggle } from "./mode-toggle";
import { Mail } from "lucide-react";

const NavbarDemo = ({ children }: { children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        {
            name: "Home",
            link: "/",
        },
        {
            name: "About",
            link: "/about",
        },
    ];

    return (
        <>
            <Navbar>
                <NavBody>
                    {/* Email Icon instead of NavbarLogo */}
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 mr-2">
                        <Mail className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                    </span>
                    <NavItems items={navItems} />
                    <div className="relative  z-20 flex items-center justify-end gap-2">
                        <ModeToggle />
                        <NavbarButton variant="primary">
                            Get Started
                        </NavbarButton>
                    </div>
                </NavBody>

                <MobileNav>
                    <MobileNavHeader>
                        {/* Email Icon instead of NavbarLogo */}
                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 mr-2">
                            <Mail className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                        </span>
                        <div className="flex items-center gap-2">
                            <ModeToggle />
                            <MobileNavToggle
                                isOpen={isOpen}
                                onClick={() => setIsOpen(!isOpen)}
                            />
                        </div>
                    </MobileNavHeader>
                    <MobileNavMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
                        <div className="flex flex-col space-y-4 w-full">
                            {navItems.map((item, idx) => (
                                <a
                                    key={`mobile-${idx}`}
                                    href={item.link}
                                    className="w-full px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                            <NavbarButton className="mt-4 w-full">
                                Get Started
                            </NavbarButton>
                        </div>
                    </MobileNavMenu>
                </MobileNav>
            </Navbar>
            <div className="container mx-auto px-4 pt-0">
                {children}
            </div>
        </>
    );
};

export default NavbarDemo;
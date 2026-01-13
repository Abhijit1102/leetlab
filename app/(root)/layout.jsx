import Navbar from "../../lib/module/home/components/Navbar";
import { currentUserRole } from "../../lib/module/auth/actions";

export default async function RootLayout({children}){
    const userRole = await currentUserRole();
    return (
        <main className="flex flex-col min-h-screen max-h-screen">
            {/* Navbar */}
            <Navbar userRole={userRole}/>
            <div className="flex-1 flex flex-col px-4 pb-4">
                <div className="absolute inset-0 -z-10 h-full w-full bg-background dark:bg-[radial-gradinet(#393e4a_1px, transparent_1px)] dark:bg-[size:16px_16px]
                bg-[radial-gradient(#dadde2_1px, transparent_1px)] bg-[radial-gradient(#dadde2_1px, transparent_1px)] bg-[size:16px_16px]">
                </div>
                {children}
            </div>
        </main>
    )
};
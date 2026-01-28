import Sidenav from "./Sidenav"

interface MainLayoutProps {
    children: React.ReactNode
}

const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div className="flex h-screen overflow-hidden w-full">
            <div className="flex-1 ml-2 my-2">
                <Sidenav />
            </div>
            <div className="flex-4 m-2 gap-2">
                <div className="">{children}</div>
            </div>
        </div>
    )

}

export default MainLayout
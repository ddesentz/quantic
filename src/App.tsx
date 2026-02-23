import { AppSidebar } from "@/components/Navigation/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Routes, Route, BrowserRouter, Outlet } from "react-router-dom";
import { NavHeader } from "./components/Navigation/nav-header";
import { TooltipProvider } from "./components/ui/tooltip";
import { Signals } from "./components/Signals/Signals";
import { Signal } from "./components/Signals/Signal/Signal";
import { CreateSignal } from "./components/Signals/CreateSignal";
import { Dashboard } from "./components/Dashboard/Dashboard";

function Layout() {
  return (
    <TooltipProvider
      key={"rootTooltip"}
      delayDuration={2000}
      skipDelayDuration={0}
    >
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="bg-background flex flex-1 flex-col">
            <NavHeader />
            <div className="bg-sidebar flex flex-1 m-4 rounded-2xl p-6 max-h-[calc(100svh-96px)]">
              <Outlet />
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="signals" element={<Signals />} />
          <Route path="signals/:signalId" element={<Signal />} />
          <Route path="new-signal" element={<CreateSignal />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

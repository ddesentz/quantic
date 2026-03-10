import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { AppSidebar } from "@/components/Navigation/app-sidebar";
import { CreateSignal } from "./components/Signals/CreateSignal";
import { Dashboard } from "./components/Dashboard/Dashboard";
import { NavHeader } from "./components/Navigation/nav-header";
import { Signal } from "./components/Signals/Signal/Signal";
import { Signals } from "./components/Signals/Signals";
import { TooltipProvider } from "./components/ui/tooltip";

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
            <div className="bg-sidebar flex flex-1 flex-col m-4 rounded-2xl p-6 max-h-[calc(100svh-96px)] overflow-hidden">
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

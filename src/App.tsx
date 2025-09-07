import { AppSidebar } from "@/components/Navigation/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Routes, Route, BrowserRouter, Outlet } from "react-router-dom";
import { NavHeader } from "./components/Navigation/nav-header";
import { CreatePosition } from "./components/Positions/CreatePosition";
import { Position } from "./components/Positions/Position";
import { Positions } from "./components/Positions/Positions";
import { Candidate } from "./components/Candidate/Candidate";
import { TooltipProvider } from "./components/ui/tooltip";
import { CreateCandidate } from "./components/Candidate/CreateCandidate";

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
          <Route index element={<Positions />} />
          <Route path="new-position" element={<CreatePosition />} />
          <Route path="new-candidate" element={<CreateCandidate />} />
          <Route path=":positionId" element={<Position />} />
          <Route path=":positionId/:candidateId" element={<Candidate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

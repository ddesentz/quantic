import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { Notifications } from "./nav-notifications";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { breadcrumbs } from "@/signals/navigation";

export function NavHeader() {
  const handleBreadCrumbSelect = (index: number) => {
    const splitPath = location.pathname.split("/");
    const slicedPath = splitPath.slice(0, index + 2);
    return slicedPath.join("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-sidebar flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 shadow-md shadow-muted border-b border-sidebar-border">
      <div className="flex items-center gap-2 px-4 w-full">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbs.value.map((crumb: string, idx: number) => (
              <Fragment key={idx}>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink asChild className="last:text-foreground">
                    <Link to={handleBreadCrumbSelect(idx)}>{crumb}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {idx !== breadcrumbs.value.length - 1 && (
                  <BreadcrumbSeparator className="hidden md:block" />
                )}
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <div className="ml-auto">
          <Notifications />
        </div>
      </div>
    </header>
  );
}

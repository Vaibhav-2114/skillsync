import DashboardDesktop from "./DashboardDesktop";
import DashboardMobile from "./DashboardMobile";

export default function DashboardHome() {
  return (
    <>
      <div className="hidden min-[480px]:block">
        <DashboardDesktop />
      </div>
      <div className="min-[480px]:hidden">
        <DashboardMobile />
      </div>
    </>
  );
}

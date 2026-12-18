import InfrastructureDetailPage from "./InfrastructureDetailPage.jsx";
import infrastructurePages from "../data/infrastructurePages.js";

export default function OverviewPage() {
  return (
    <InfrastructureDetailPage
      page={infrastructurePages.overview}
      testId="overview-page"
    />
  );
}

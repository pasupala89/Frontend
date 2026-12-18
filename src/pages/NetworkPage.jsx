import InfrastructureDetailPage from "./InfrastructureDetailPage.jsx";
import infrastructurePages from "../data/infrastructurePages.js";

export default function NetworkPage() {
  return (
    <InfrastructureDetailPage
      page={infrastructurePages.network}
      testId="network-page"
    />
  );
}

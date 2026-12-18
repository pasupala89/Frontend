import InfrastructureDetailPage from "./InfrastructureDetailPage.jsx";
import infrastructurePages from "../data/infrastructurePages.js";

export default function SecurityPage() {
  return (
    <InfrastructureDetailPage
      page={infrastructurePages.security}
      testId="security-page"
    />
  );
}

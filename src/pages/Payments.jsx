import PaymentForm from "../components/PaymentForm";
import PaymentList from "../components/PaymentList";
import PageWrapper from "../components/PageWrapper";

export default function Payments() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-bold mb-6">Payments</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <PaymentForm />
        </div>

        <div className="lg:col-span-2">
          <PaymentList />
        </div>
      </div>
    </PageWrapper>
  );
}

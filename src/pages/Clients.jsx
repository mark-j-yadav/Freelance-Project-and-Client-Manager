import ClientForm from "../components/ClientForm";
import ClientList from "../components/ClientList";

export default function Clients() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Clients</h1>
      <ClientForm />
      <ClientList />
    </>
  );
}

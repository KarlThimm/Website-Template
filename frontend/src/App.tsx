import { useState } from "react";
import { gql, useMutation, useQuery } from "@apollo/client";
import { Button, Card, CardHeader, CardBody, Input } from "@heroui/react";

const LIST_ATHLETES = gql`
  query ListAthletes {
    athletes(order_by: { created_at: desc }) {
      id
      name
      sport
      created_at
    }
  }
`;

const ADD_ATHLETE = gql`
  mutation AddAthlete($name: String!, $sport: String!) {
    insert_athletes_one(object: { name: $name, sport: $sport }) {
      id
    }
  }
`;

export default function App() {
  const { data, loading, error, refetch } = useQuery(LIST_ATHLETES);
  const [addAthlete, { loading: adding }] = useMutation(ADD_ATHLETE);
  const [name, setName] = useState("");
  const [sport, setSport] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sport) return;
    await addAthlete({ variables: { name, sport } });
    setName(""); setSport("");
    refetch();
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">FatLete 🏋️‍♀️</h1>

      <Card className="mb-6">
        <CardHeader className="text-xl font-semibold">Add athlete</CardHeader>
        <CardBody>
          <form onSubmit={onSubmit} className="flex gap-3 items-end">
            <Input label="Name" value={name} onChange={(e)=>setName(e.target.value)} />
            <Input label="Sport" value={sport} onChange={(e)=>setSport(e.target.value)} />
            <Button type="submit" isLoading={adding}>Create</Button>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardHeader className="text-xl font-semibold">Athletes</CardHeader>
        <CardBody>
          {loading && <p>Loading…</p>}
          {error && <p className="text-red-500">Error: {error.message}</p>}
          <ul className="space-y-2">
            {data?.athletes?.map((a: any) => (
              <li key={a.id} className="flex justify-between border rounded-xl p-3">
                <span className="font-medium">{a.name}</span>
                <span className="opacity-70">{a.sport}</span>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </div>
  );
}

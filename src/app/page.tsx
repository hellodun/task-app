import AddTasks from "@/components/AddTasks";
import ViewTasks from "@/components/ViewTasks";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div>
        <AddTasks />
        <ViewTasks />
      </div>
    </main>
  );
}

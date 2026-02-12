import { WeeklyTodoApp } from "../components/WeeklyTodoApp";
import { UserButton, useUser } from "@clerk/clerk-react";

const Index = () => {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="flex justify-between items-center p-4 border-b">
        <h1 className="text-xl font-semibold">Weekly To-Do</h1>
        <UserButton afterSignOutUrl="/sign-in" />
      </div>

      <WeeklyTodoApp clerkUserId={user?.id} />
    </div>
  );
};

export default Index;

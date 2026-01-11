import { UserButton } from "@clerk/nextjs"
import { onBoardUser } from "@/lib/module/auth/actions";

export default async function Home(){
  await onBoardUser();
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <UserButton />
    </div>
  )
}
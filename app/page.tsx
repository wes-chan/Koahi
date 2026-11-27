import HuntList from "./section/hunt";
import Header from "./component/header";
import { Suspense } from "react";
export default function Home() {
  return (
    <>
      <Suspense fallback={<div className="h-16" />}>
        <Header />
      </Suspense>
      <Suspense fallback={<p className="px-5 text-sm text-muted-foreground">Loading hunt list...</p>}>
      <HuntList />
      </Suspense>
    </>
  );
}

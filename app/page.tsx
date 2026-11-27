import HuntList from "./section/hunt";
import Header from "./component/header";
import { Suspense } from "react";
export default function Home() {
  return (
    <>
      <Suspense fallback={<div className="h-16" />}>
        <Header />
      </Suspense>
      <HuntList />
    </>
  );
}

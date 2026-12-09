"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import SearchBrowser from "./searchbrowser"
import DealList from "./deal";
import type { Card, Deal } from "@/lib/types";


export default function HuntTabs({cards, deals}: {cards: Card[]; deals: Deal[]} ) {


  return (
    <Tabs defaultValue="hunt" className="gap-4">
        <TabsList>
            <TabsTrigger value="hunt">Hunt list</TabsTrigger>
            <TabsTrigger value="deal">Deals ({deals.length})</TabsTrigger>   

            </TabsList>

            <TabsContent value="hunt" keepMounted>
                <SearchBrowser cards={cards}/>
            </TabsContent>

            <TabsContent value="deal">
                <DealList deals={deals}/>
            </TabsContent>
    </Tabs>
   
  );
}

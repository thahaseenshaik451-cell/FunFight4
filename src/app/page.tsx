"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Gem, Loader2, Dices, User, ShieldQuestion, Swords } from "lucide-react";
import { FunFightLogo } from "@/components/icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getFightScenario } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

const players = [
  { name: "Captain Chuckle", initial: "CC" },
  { name: "Giga Chad", initial: "GC" },
  { name: "Meme Lord", initial: "ML" },
  { name: "Sir Reginald", initial: "SR" },
];

const currentUser = {
  name: "Player 1",
  initial: "P1",
};

export default function Home() {
  const [isPending, startTransition] = useTransition();
  const [fightResult, setFightResult] = useState("");
  const [opponent, setOpponent] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleChallenge = (opponentName: string) => {
    setOpponent(opponentName);
    setIsDialogOpen(true);
    setFightResult("");

    startTransition(async () => {
      const result = await getFightScenario(currentUser.name, opponentName);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
        setIsDialogOpen(false);
      } else {
        setFightResult(result.data || "The fight is too funny to describe!");
      }
    });
  };

  return (
    <>
      <div className="flex min-h-screen w-full flex-col bg-transparent">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card/80 px-4 backdrop-blur-sm md:px-6">
          <div className="flex items-center gap-2 font-semibold">
            <FunFightLogo className="h-6 w-6 text-primary" />
            <span className="text-xl font-headline">FunFight 4</span>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 lg:p-10">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User /> Your Character
                </CardTitle>
                <CardDescription>
                  This is you! Ready to battle?
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4">
                  <Avatar className="h-16 w-16">
                    <Image src="https://picsum.photos/100/100?random=5" alt={currentUser.name} width={100} height={100} data-ai-hint="warrior portrait" className="rounded-full" />
                    <AvatarFallback>{currentUser.initial}</AvatarFallback>
                  </Avatar>
                  <div className="font-semibold text-lg">{currentUser.name}</div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldQuestion /> Game Lobby
                </CardTitle>
                <CardDescription>
                  Challenge your friends to a friendly duel!
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {players.map((player, index) => (
                  <div
                    key={player.name}
                    className="flex items-center justify-between rounded-lg border p-3 shadow-sm transition-all hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <Image src={`https://picsum.photos/100/100?random=${index + 1}`} alt={player.name} width={100} height={100} data-ai-hint="fantasy character" className="rounded-full" />
                        <AvatarFallback>{player.initial}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{player.name}</span>
                    </div>
                    <Button
                      size="lg"
                      onClick={() => handleChallenge(player.name)}
                      aria-label={`Challenge ${player.name}`}
                      className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      <Swords className="mr-2 h-4 w-4" />
                      Battle!
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="lg:col-span-3">
               <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gem /> Treasure Hunt
                </CardTitle>
                <CardDescription>
                  Team up or compete to find hidden treasures. A new adventure awaits!
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center gap-4 text-center h-48 rounded-lg bg-muted/30">
                <p className="text-muted-foreground">This game mode is under construction.</p>
                <Button disabled>Start a Hunt (Soon!)</Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] md:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl font-headline">
              <Dices /> The Battle Begins!
            </DialogTitle>
          </DialogHeader>
          <div className="min-h-[200px] py-4 flex items-center justify-center">
            {isPending ? (
              <div className="flex flex-col items-center justify-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Generating an epic (and silly) fight...</p>
              </div>
            ) : (
              <div className="space-y-4 text-sm text-foreground/90 animate-in fade-in-50 w-full">
                <p className="font-bold text-base text-primary">{currentUser.name} vs. {opponent}</p>
                <p className="leading-relaxed">{fightResult}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

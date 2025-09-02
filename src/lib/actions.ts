'use server';

import { generateHumorousFight } from "@/ai/flows/generate-humorous-fight";

export async function getFightScenario(player1Name: string, player2Name: string) {
  try {
    if (!player1Name || !player2Name) {
      return { data: null, error: "Player names are required." };
    }

    const result = await generateHumorousFight({
      player1Name,
      player2Name,
      memeContext: "popular internet memes, funny animals, relatable situations",
    });

    return { data: result.fightScenario, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: "Oops! The battlefield is a bit messy right now. Please try again." };
  }
}

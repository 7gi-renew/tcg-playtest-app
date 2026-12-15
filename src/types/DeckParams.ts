export interface DeckParams {
  params: {
    deckID: Promise<string | number>,
    deckName: Promise<string>
  };
}

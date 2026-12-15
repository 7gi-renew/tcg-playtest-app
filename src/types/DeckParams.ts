export interface DeckParams {
  params: {
    deckid: Promise<string | number>,
    deckName: Promise<string>
  };
}

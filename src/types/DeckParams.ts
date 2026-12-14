export interface DeckParams {
  params: {
    id: Promise<string | number>,
    name: Promise<string>
  };
}

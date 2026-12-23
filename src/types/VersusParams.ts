export interface VersusParams {
  params: {
    opponentId: Promise<string | number>,
    opponentName: Promise<string>
  };
}

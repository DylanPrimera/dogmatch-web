export interface MatchDog {
  id: string;
  name: string;
  photoUrl: string | null;
  breedName: string;
}

export interface MatchSummary {
  id: string;
  myDog: MatchDog;
  otherDog: MatchDog;
  otherOwnerId: string;
  otherOwnerLabel: string;
  lastMessage: { body: string; createdAt: string; mine: boolean } | null;
  createdAt: string;
}

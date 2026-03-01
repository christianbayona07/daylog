export type Mood = 1 | 2 | 3 | 4 | 5

export type JournalEntry = {
  id: string
  date: string // YYYY-MM-DD
  createdAt: string
  mood: Mood
  answers: {
    dayOverall: string
    wentWell: string
    couldBeBetter: string
    grateful: string
    tomorrowFocus: string
  }
}

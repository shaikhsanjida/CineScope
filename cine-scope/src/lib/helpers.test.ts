   import { describe, expect, it } from "vitest"
   import { formatRuntime, ratingTier, releaseYear, shortSource } from "./helpers"

   describe("releaseYear", () => {
     it("keeps movie years unchanged", () => {
       expect(releaseYear("2010")).toBe("2010")
     })

     it("keeps the first year of a series range", () => {
       expect(releaseYear("2011-2019")).toBe("2011")
     })
   })

   describe("formatRuntime", () => {
     it("formats minutes under an hour", () => {
       expect(formatRuntime("42 min")).toBe("42m")
     })

     it("formats hours and minutes", () => {
       expect(formatRuntime("148 min")).toBe("2h 28m")
     })

     it("answers null for N/A and garbage", () => {
       expect(formatRuntime("N/A")).toBeNull()
       expect(formatRuntime("")).toBeNull()
     })
   })

   describe("ratingTier", () => {
     it("calls 7 and up high", () => {
       expect(ratingTier("8.8")).toBe("high")
       expect(ratingTier("7.0")).toBe("high")
     })

     it("calls 5 to 7 mid", () => {
       expect(ratingTier("6.1")).toBe("mid")
     })

     it("calls below 5 low", () => {
       expect(ratingTier("3.4")).toBe("low")
     })

     it("answers unknown for N/A and garbage", () => {
       expect(ratingTier("N/A")).toBe("unknown")
       expect(ratingTier("")).toBe("unknown")
     })
   })

   describe("shortSource", () => {
     it("shortens the three known sources", () => {
       expect(shortSource("Internet Movie Database")).toBe("IMDB")
       expect(shortSource("Metacritic")).toBe("Metascore")
       expect(shortSource("Rotten Tomatoes")).toBe("RT")
     })

     it("passes unknown sources through", () => {
       expect(shortSource("Critics Choice")).toBe("Critics Choice")
     })
   })
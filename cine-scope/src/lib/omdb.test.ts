import { describe, expect, it } from "vitest"
import { buildDetailUrl, buildSearchUrl } from "./omdb"

describe("buildSearchUrl", () => {
  it("builds the search call", () => {
    const url = buildSearchUrl("batman", 2, "KEY")
    expect(url).toContain("s=batman")
    expect(url).toContain("page=2")
    expect(url).toContain("apikey=KEY")
  })

  it("encodes spaces and special characters", () => {
    const url = buildSearchUrl("fast and furious", 1, "KEY")
    expect(url).toContain("s=fast+and+furious")
  })

  it("omits type and year when off", () => {
    const url = buildSearchUrl("batman", 1, "KEY")
    expect(url).not.toContain("&type=")
    expect(url).not.toContain("&y=")
  })

  it("includes type and year when set", () => {
    const url = buildSearchUrl("batman", 1, "KEY", "movie", "2008")
    expect(url).toContain("type=movie")
    expect(url).toContain("y=2008")
  })
})

describe("buildDetailUrl", () => {
  it("builds the detail call with full plot", () => {
    const url = buildDetailUrl("tt1375666", "KEY")
    expect(url).toContain("i=tt1375666")
    expect(url).toContain("plot=full")
  })
})
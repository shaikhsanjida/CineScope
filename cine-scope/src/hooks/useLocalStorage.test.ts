// @vitest-environment jsdom
import { renderHook } from "@testing-library/react"
import { describe, expect, it, beforeEach } from "vitest"
import { useLocalStorage } from "./useLocalStorage"

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it("starts with the initial value when storage is empty", () => {
    const { result } = renderHook(() => useLocalStorage<string[]>("k", []))
    expect(result.current[0]).toEqual([])
  })

  it("reads back a saved array", () => {
    localStorage.setItem("k", JSON.stringify([{ imdbID: "tt1" }]))
    const { result } = renderHook(() => useLocalStorage("k", []))
    expect(result.current[0]).toEqual([{ imdbID: "tt1" }])
  })
})
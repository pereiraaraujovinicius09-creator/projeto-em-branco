import { describe, expect, it } from "vitest";
import { formatGameMoney } from "./index";

describe("moeda fictícia", () => {
  it("formata valores sempre em CC$ e nunca em moeda real", () => {
    expect(formatGameMoney(12_400_000)).toBe("CC$ 12,4 mi");
    expect(formatGameMoney(-850_000)).toBe("-CC$ 850 mil");
  });
});

import { classifySentiment } from "../lib/sentiment";

describe("Sentiment Classification", () => {
  test("returns positive when positiveScore > 0.7", () => {
    expect(classifySentiment(0.8, 0.1)).toBe("positive");
  });

  test("returns negative when negativeScore > 0.7", () => {
    expect(classifySentiment(0.2, 0.8)).toBe("negative");
  });

  test("returns mixed otherwise", () => {
    expect(classifySentiment(0.5, 0.4)).toBe("mixed");
  });
});
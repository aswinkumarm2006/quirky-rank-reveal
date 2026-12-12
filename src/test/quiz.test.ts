import { describe, expect, it } from "vitest";

import {
  calculateScore,
  getPersonalityRank,
  personalityRanks,
  quizQuestions,
  shuffleQuestions,
} from "@/lib/quiz";

describe("adult quiz rules", () => {
  it("has exactly ten questions with exactly three answers each", () => {
    expect(quizQuestions).toHaveLength(10);
    expect(quizQuestions.every((question) => question.options.length === 3)).toBe(true);
  });

  it("calculates a 0–100 score from ten answers", () => {
    expect(calculateScore(Array(10).fill(0))).toBe(0);
    expect(calculateScore([10, 10, 10, 10, 10, 0, 0, 0, 0, 0])).toBe(50);
    expect(calculateScore(Array(10).fill(10))).toBe(100);
  });

  it("covers all eleven score brackets without gaps", () => {
    expect(personalityRanks).toHaveLength(11);
    expect(personalityRanks.map((rank) => rank.name).filter((name, index, names) => names.indexOf(name) === index)).toHaveLength(11);
    expect(getPersonalityRank(9).name).toBe(personalityRanks[0]?.name);
    expect(getPersonalityRank(10).name).toBe(personalityRanks[1]?.name);
    expect(getPersonalityRank(99).name).toBe(personalityRanks[9]?.name);
    expect(getPersonalityRank(100).name).toBe(personalityRanks[10]?.name);
  });

  it("shuffles the question order while keeping every question", () => {
    const shuffled = shuffleQuestions(quizQuestions, () => 0);
    expect(shuffled).toHaveLength(quizQuestions.length);
    expect(shuffled.map((question) => question.id).sort()).toEqual(quizQuestions.map((question) => question.id).sort());
    expect(shuffled.map((question) => question.id)).not.toEqual(quizQuestions.map((question) => question.id));
  });
});
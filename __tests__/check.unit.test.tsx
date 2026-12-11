import { describe, expect, test } from "vitest";
import { render, screen } from '@testing-library/react'
import Page from "../app/page"

describe('テスト項目', () => {
  test("h1タグが存在すること", () => {
    render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toBeDefined()
  });
});
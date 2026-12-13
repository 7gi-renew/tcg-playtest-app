import { describe, test } from "vitest";
import { render } from '@testing-library/react'
import Page from "../app/page"

describe('テスト項目', () => {
  test("トップページが読み込めること", () => {
    render(<Page />)
  });
});
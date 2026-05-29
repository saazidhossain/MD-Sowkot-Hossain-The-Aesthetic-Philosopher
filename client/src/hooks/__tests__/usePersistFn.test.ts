import { renderHook } from "@testing-library/react";
import { usePersistFn } from "../usePersistFn";
import { expect, test, describe, vi } from "vitest";

describe("usePersistFn", () => {
  test("returns a function that calls the latest passed function", () => {
    let value = 1;
    const fn1 = () => value + 1;
    const fn2 = () => value + 2;

    const { result, rerender } = renderHook(({ fn }) => usePersistFn(fn), {
      initialProps: { fn: fn1 },
    });

    expect(result.current()).toBe(2);

    rerender({ fn: fn2 });

    expect(result.current()).toBe(3);
  });

  test("the returned function reference remains stable across re-renders", () => {
    const fn1 = () => {};
    const fn2 = () => {};

    const { result, rerender } = renderHook(({ fn }) => usePersistFn(fn), {
      initialProps: { fn: fn1 },
    });

    const persistFnRef1 = result.current;

    rerender({ fn: fn2 });

    const persistFnRef2 = result.current;

    expect(persistFnRef1).toBe(persistFnRef2);
  });

  test("properly passes arguments to the passed function", () => {
    const fn = vi.fn((a: number, b: string) => `${a}-${b}`);
    const { result } = renderHook(() => usePersistFn(fn));

    expect(result.current(1, "test")).toBe("1-test");
    expect(fn).toHaveBeenCalledWith(1, "test");
  });

  test("maintains the this context when called", () => {
    const fn = function(this: { value: number }, a: number) {
      return this.value + a;
    };

    const { result } = renderHook(() => usePersistFn(fn));

    const obj = {
      value: 10,
      method: result.current
    };

    expect(obj.method(5)).toBe(15);
  });
});

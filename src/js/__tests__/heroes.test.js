import sortHeroesByHealth from '../heroes';

describe('sortHeroesByHealth', () => {
  test('should sort heroes by health in descending order', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 }
    ];

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 }
    ];

    const result = sortHeroesByHealth(heroes);

    // toBe НЕ РАБОТАЕТ для объектов/массивов!
    // expect(result).toBe(expected); // ❌ Упадёт

    // toEqual работает — делает глубокое сравнение (deep equality)
    expect(result).toEqual(expected); // ✅ Пройдёт
  });

  test('should handle empty array', () => {
    const heroes = [];
    const result = sortHeroesByHealth(heroes);
    expect(result).toEqual([]);
  });

  test('should handle single hero', () => {
    const heroes = [{ name: 'маг', health: 50 }];
    const result = sortHeroesByHealth(heroes);
    expect(result).toEqual([{ name: 'маг', health: 50 }]);
  });

  test('should handle heroes with same health', () => {
    const heroes = [
      { name: 'воин1', health: 50 },
      { name: 'воин2', health: 50 },
      { name: 'маг', health: 100 }
    ];

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'воин1', health: 50 },
      { name: 'воин2', health: 50 }
    ];

    const result = sortHeroesByHealth(heroes);
    expect(result).toEqual(expected);
  });
});

export const filterDishes = (dishes, filterValue) => {
  const filterString = filterValue?.trim().toLowerCase();

  if (!filterString) {
    return dishes;
  }

  return dishes.filter((dish) =>
    dish.strMeal.toLowerCase().includes(filterString)
  );
};

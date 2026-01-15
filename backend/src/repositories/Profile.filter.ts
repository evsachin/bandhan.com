export function buildProfileFilter(query: any) {
  const filter: any = {};

  if (query.gender) {
    filter.gender = query.gender;
  }

  if (query.profession) {
    filter.profession = query.profession;
  }

  if (query.caste) {
    filter.caste = query.caste;
  }

  if (query.place) {
    filter.place = query.place;
  }

  if (query.salaryMin || query.salaryMax) {
    filter.salary = {};
    if (query.salaryMin) {
      filter.salary.$gte = Number(query.salaryMin);
    }
    if (query.salaryMax) {
      filter.salary.$lte = Number(query.salaryMax);
    }
  }

  return filter;
}

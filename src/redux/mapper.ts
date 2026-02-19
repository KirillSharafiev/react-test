import { SortPropertyEnum } from './Filter/types';

export const mapSortToApi = (sort: SortPropertyEnum): string => {
  switch (sort) {
    case SortPropertyEnum.TITLE_ASC:
      return 'name';
    case SortPropertyEnum.TITLE_DESC:
      return '-name';
    case SortPropertyEnum.PRICE_ASC:
      return 'price';
    case SortPropertyEnum.PRICE_DESC:
      return '-price';
    default:
      return '';
  }
};

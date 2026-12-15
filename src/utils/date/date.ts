import dayjs from 'dayjs'

export const convertToDisplayFormat = (date: string) => {
  return dayjs(date).format('YYYY/MM/DD')
}

console.log("Bài 1: ");

enum WeekDays {
  monday = "Thứ Hai",
  tuesday = "Thứ Ba",
  wednesday = "Thứ Tư",
  thursday = "Thứ Năm",
  friday = "Thứ Sáu",
  saturday = "Thứ Bảy",
  sunday = "Chủ Nhật",
}

for (const day in WeekDays) {
  console.log(WeekDays[day as keyof typeof WeekDays]);
}

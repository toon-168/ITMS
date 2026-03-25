
export const headerMapping: Record<string, string> = {
  'Sno.': 'รหัสทรัพย์สินย่อย',
  'SNO.': 'รหัสทรัพย์สินย่อย',
  'SNo.': 'รหัสทรัพย์สินย่อย',
  'ศ.ต้นทุน': 'ศูนย์ต้นทุน',
  'Pers.No.': 'รหัสพนักงาน',
  'หน่วยงาน': 'แผนก/กฟส.(xs)'
};

export const getDisplayHeader = (header: string): string => {
  const normalizedHeader = header.trim();
  const mappingKey = Object.keys(headerMapping).find(
    key => key.toLowerCase() === normalizedHeader.toLowerCase()
  );
  return mappingKey ? headerMapping[mappingKey] : header;
};

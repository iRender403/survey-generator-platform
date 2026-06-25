interface MaterialsHeaderProps {
  title: string;
  desc: string;
  titleSize: string;
  descSize: string;
  titleWeight: number;
  descWeight: number;
  titleItalic: number;
  descItalic: number;
  titleColor: string;
  descColor: string;
}

export default function MaterialsHeader({
  title,
  desc,
  titleSize,
  descSize,
  titleWeight,
  descWeight,
  titleItalic,
  descItalic,
  titleColor,
  descColor,
}: MaterialsHeaderProps) {
  return (
    <div style={{ marginBottom: '15px' }}>
      {/* 标题 */}
      <h2
        style={{
          fontSize: (titleSize || '20') + 'px',
          fontWeight: titleWeight === 0 ? 700 : 400,
          fontStyle: titleItalic === 0 ? 'italic' : 'normal',
          color: titleColor || '#000',
          margin: 0,
        }}
      >
        {title || '无标题'}
      </h2>
      {/* 描述 */}
      <div
        style={{
          fontSize: (descSize || '14') + 'px',
          fontWeight: descWeight === 0 ? 700 : 400,
          fontStyle: descItalic === 0 ? 'italic' : 'normal',
          color: descColor || '#606266',
          textIndent: '5px',
          marginTop: '5px',
        }}
      >
        {desc || '无描述'}
      </div>
    </div>
  );
}

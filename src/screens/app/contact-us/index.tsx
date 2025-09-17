import { CommonBox, CommonText, CommonHeader } from '@components';
import { Pixelate } from '@utils';
import { useTheme } from '@themes';
import { SupportCard } from './component';

export const ContactUs = () => {
  const { theme } = useTheme();
  const supportInfo = [
    {
      title: 'Call Support',
      label1: 'Toll Free Number',
      value1: '1800-123-4567',
      label2: 'Working hours',
      value2: '10AM – 7PM (Mon–Fri)',
    },
    {
      title: 'Email Us',
      label1: 'Drop your concerns at',
      value1: 'support@zipshop.com',
      label2: 'Response Time',
      value2: 'Within 24 hours',
    },
  ];
  return (
    <>
      <CommonHeader title="Contact Us" showBackButton={true} />
      <CommonBox>
        {supportInfo.map((info, index) => (
          <SupportCard
            key={index}
            title={info.title}
            label1={info.label1}
            value1={info.value1}
            label2={info.label2}
            value2={info.value2}
          />
        ))}
      </CommonBox>
    </>
  );
};

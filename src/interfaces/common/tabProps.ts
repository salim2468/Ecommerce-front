export default interface TabProps {
  tabItems: string[];
  activeTab: number;
  onTabClick: (tabIndex: number) => void;
}

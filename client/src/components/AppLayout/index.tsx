import { AppShell, Group, Text, ActionIcon, useMantineColorScheme } from '@mantine/core';
import { IconSun, IconMoon } from '@tabler/icons-react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import s from './AppLayout.module.css';

function isWhiteMainPage(pathname: string) {
  return /^\/ads\/[^/]+$/.test(pathname) || /^\/ads\/[^/]+\/edit$/.test(pathname);
}

function AppLayout() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const { pathname } = useLocation();
  const whiteMain = isWhiteMainPage(pathname);

  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Text
            component={Link}
            to="/ads"
            fw={700}
            size="lg"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            Мои объявления
          </Text>
          <ActionIcon
            variant="default"
            onClick={toggleColorScheme}
            size="lg"
            aria-label="Переключить тему"
          >
            {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
          </ActionIcon>
        </Group>
      </AppShell.Header>
      <AppShell.Main className={whiteMain ? s.mainCard : s.main}>
        <div className={s.content}>
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
}

export default AppLayout;

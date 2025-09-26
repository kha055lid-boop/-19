import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Donors from '../app/donors/page';
import Donations from '../app/donations/page';
import Messages from '../app/messages/page';
import Reports from '../app/reports/page';

// Mock fetch
global.fetch = jest.fn();

describe('Donors Page', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockResolvedValue({
      json: () => Promise.resolve([
        { id: '1', name: 'أحمد محمد', phone: '0501234567', city: 'الرياض', tags: ['زكاة'] }
      ]),
    });
  });

  it('renders donors page', async () => {
    render(<Donors />);
    expect(screen.getByText('إدارة المتبرعين')).toBeInTheDocument();
  });
});

describe('Donations Page', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockResolvedValue({
      json: () => Promise.resolve([
        { id: '1', type: 'زكاة', amount: 1000, status: 'ساري' }
      ]),
    });
  });

  it('renders donations page', async () => {
    render(<Donations />);
    expect(screen.getByText('سجل التبرعات')).toBeInTheDocument();
  });
});

describe('Messages Page', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockResolvedValue({
      json: () => Promise.resolve([
        { id: '1', title: 'شكر للتبرع', channel: 'whatsapp' }
      ]),
    });
  });

  it('renders messages page', async () => {
    render(<Messages />);
    expect(screen.getByText('قوالب الرسائل')).toBeInTheDocument();
  });
});

describe('Reports Page', () => {
  it('renders reports page', () => {
    render(<Reports />);
    expect(screen.getByText('لوحة التقارير')).toBeInTheDocument();
  });
});

import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 24, 23, 30) });
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  });

  afterEach(() => vi.useRealTimers());

  function load() {
    const fixture = TestBed.createComponent(App);
    TestBed.tick();
    const request = TestBed.inject(HttpTestingController).expectOne((r) => r.url === '/api/issue/');
    return { fixture, request, page: fixture.nativeElement as HTMLElement };
  }

  it('should list comics from the past 7 days', async () => {
    const { fixture, request, page } = load();
    expect(request.request.params.get('store_date_range_after')).toBe('2026-12-18');
    expect(request.request.params.get('store_date_range_before')).toBe('2026-12-24');

    request.flush({
      results: [
        { id: 1, issue: 'Saga (2012) #1', store_date: '2026-12-23', image: 'https://x.test/1.jpg' },
        { id: 2, issue: 'Bone (1991) #2', store_date: '2026-12-22', image: null },
      ],
    });
    await fixture.whenStable();

    const items = [...page.querySelectorAll('li')].map((li) => li.textContent);
    expect(items).toHaveLength(2);
    expect(items[0]).toContain('Saga (2012) #1');
    expect(items[0]).toContain('Dec 23, 2026');
    expect(page.querySelectorAll('img')).toHaveLength(1);
  });

  it('should show an error when Metron rejects the request', async () => {
    const { fixture, request, page } = load();
    request.flush(null, { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();

    expect(page.querySelector('[role=alert]')?.textContent).toContain('401');
  });
});

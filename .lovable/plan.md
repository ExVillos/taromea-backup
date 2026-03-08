

# Eksport krytycznych danych konfiguracyjnych jako SQL INSERT

Wszystkie dane zostaly pobrane z bazy. Ponizej plan:

## Co zostanie wyeksportowane

1. **custom_guides** (9 przewodnikow AI) - z pelnym system_prompt, avatarami, taliami
2. **app_settings** (25 wpisow) - wersja, polityki prywatnosci w 12 jezykach, regulaminy, opisy
3. **premium_feature_settings** (15 wpisow) - limity free/premium dla kazdej funkcji
4. **energy_costs** (5 wpisow) - koszty energii za akcje
5. **energy_packs** (4 wpisy) - pakiety energii ze Stripe price ID
6. **user_roles** (2 wpisy) - admin i mentor

## Implementacja

Utworze plik `migration-export.sql` w katalogu glownym projektu z gotowymi INSERT-ami. Kazda tabela bedzie miala:
- Komentarz naglowkowy
- INSERT ... ON CONFLICT DO NOTHING (zeby mozna bylo uruchomic wielokrotnie bez bledow)
- Zachowane oryginalne UUID-y i timestampy

## Uwagi
- **user_roles** - zawiera user_id, ktore beda inne w nowym projekcie (uzytkownicy beda mieli nowe UUID). Te INSERT-y nalezy zaktualizowac recznie po migracji uzytkownikow.
- **energy_packs** - zawieraja stripe_price_id, ktore moga wymagac aktualizacji jesli zmieni sie konto Stripe.
- Plik bedzie gotowy do uruchomienia w SQL Editor nowego projektu.


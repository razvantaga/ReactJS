/* =========================================================
 * Bootstrap year calendar v1.1.0
 * Repo: https://github.com/Paul-DS/bootstrap-year-calendar
 * =========================================================
 * Created by Paul David-Sivelle
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * ========================================================= */

(function ($) {
    var Calendar = function (element, options) {
        this.element = element;
        this.element.addClass('calendar');

        this._initializeEvents(options);
        this._initializeOptions(options);
        this.setYear(this.options.startYear);
    };

    Calendar.prototype = {
        constructor: Calendar,
        _initializeOptions: function (opt) {
            if (opt == null) {
                opt = [];
            }

            this.options = {
                startYear: !isNaN(parseInt(opt.startYear)) ? parseInt(opt.startYear) : new Date().getFullYear(),
                minDate: opt.minDate instanceof Date ? opt.minDate : null,
                maxDate: opt.maxDate instanceof Date ? opt.maxDate : null,
                language: (opt.language != null && dates[opt.language] != null) ? opt.language : 'en',
                allowOverlap: opt.allowOverlap != null ? opt.allowOverlap : true,
                displayWeekNumber: opt.displayWeekNumber != null ? opt.displayWeekNumber : false,
                displayDisabledDataSource: opt.displayDisabledDataSource != null ? opt.displayDisabledDataSource : false,
                displayHeader: opt.displayHeader != null ? opt.displayHeader : true,
                alwaysHalfDay: opt.alwaysHalfDay != null ? opt.alwaysHalfDay : false,
                enableRangeSelection: opt.enableRangeSelection != null ? opt.enableRangeSelection : false,
                disabledDays: opt.disabledDays instanceof Array ? opt.disabledDays : [],
                disabledWeekDays: opt.disabledWeekDays instanceof Array ? opt.disabledWeekDays : [],
                hiddenWeekDays: opt.hiddenWeekDays instanceof Array ? opt.hiddenWeekDays : [],
                roundRangeLimits: opt.roundRangeLimits != null ? opt.roundRangeLimits : false,
                dataSource: opt.dataSource instanceof Array ? opt.dataSource : [],
                style: opt.style == 'background' || opt.style == 'border' || opt.style == 'custom' ? opt.style : 'border',
                enableContextMenu: opt.enableContextMenu != null ? opt.enableContextMenu : false,
                contextMenuItems: opt.contextMenuItems instanceof Array ? opt.contextMenuItems : [],
                customDayRenderer: $.isFunction(opt.customDayRenderer) ? opt.customDayRenderer : null,
                customDataSourceRenderer: $.isFunction(opt.customDataSourceRenderer) ? opt.customDataSourceRenderer : null,
                weekStart: !isNaN(parseInt(opt.weekStart)) ? parseInt(opt.weekStart) : null
            };

            this._initializeDatasourceColors();
        },
        _initializeEvents: function (opt) {
            if (opt == null) {
                opt = [];
            }

            if (opt.yearChanged) {
                this.element.bind('yearChanged', opt.yearChanged);
            }
            if (opt.renderEnd) {
                this.element.bind('renderEnd', opt.renderEnd);
            }
            if (opt.clickDay) {
                this.element.bind('clickDay', opt.clickDay);
            }
            if (opt.dayContextMenu) {
                this.element.bind('dayContextMenu', opt.dayContextMenu);
            }
            if (opt.selectRange) {
                this.element.bind('selectRange', opt.selectRange);
            }
            if (opt.mouseOnDay) {
                this.element.bind('mouseOnDay', opt.mouseOnDay);
            }
            if (opt.mouseOutDay) {
                this.element.bind('mouseOutDay', opt.mouseOutDay);
            }
        },
        _initializeDatasourceColors: function () {
            for (var i = 0; i < this.options.dataSource.length; i++) {
                if (this.options.dataSource[i].color == null) {
                    this.options.dataSource[i].color = colors[i % colors.length];
                }
            }
        },
        render: function () {
            this.element.empty();

            if (this.options.displayHeader) {
                this._renderHeader();
            }

            this._renderBody();
            this._renderDataSource();

            this._applyEvents();
            this.element.find('.months-container').fadeIn(500);

            this._triggerEvent('renderEnd', {currentYear: this.options.startYear});
        },
        _renderHeader: function () {
            var header = $(document.createElement('div'));
            header.addClass('calendar-header panel panel-default');

            var headerTable = $(document.createElement('table'));

            var prevDiv = $(document.createElement('th'));
            prevDiv.addClass('prev');

            if (this.options.minDate != null && this.options.minDate > new Date(this.options.startYear - 1, 11, 31)) {
                prevDiv.addClass('disabled');
            }

            var prevIcon = $(document.createElement('span'));
            prevIcon.addClass('glyphicon glyphicon-chevron-left');

            prevDiv.append(prevIcon);

            headerTable.append(prevDiv);

            var prev2YearDiv = $(document.createElement('th'));
            prev2YearDiv.addClass('year-title year-neighbor2 hidden-sm hidden-xs');
            prev2YearDiv.text(this.options.startYear - 2);

            if (this.options.minDate != null && this.options.minDate > new Date(this.options.startYear - 2, 11, 31)) {
                prev2YearDiv.addClass('disabled');
            }

            headerTable.append(prev2YearDiv);

            var prevYearDiv = $(document.createElement('th'));
            prevYearDiv.addClass('year-title year-neighbor hidden-xs');
            prevYearDiv.text(this.options.startYear - 1);

            if (this.options.minDate != null && this.options.minDate > new Date(this.options.startYear - 1, 11, 31)) {
                prevYearDiv.addClass('disabled');
            }

            headerTable.append(prevYearDiv);

            var yearDiv = $(document.createElement('th'));
            yearDiv.addClass('year-title');
            yearDiv.text(this.options.startYear);

            headerTable.append(yearDiv);

            var nextYearDiv = $(document.createElement('th'));
            nextYearDiv.addClass('year-title year-neighbor hidden-xs');
            nextYearDiv.text(this.options.startYear + 1);

            if (this.options.maxDate != null && this.options.maxDate < new Date(this.options.startYear + 1, 0, 1)) {
                nextYearDiv.addClass('disabled');
            }

            headerTable.append(nextYearDiv);

            var next2YearDiv = $(document.createElement('th'));
            next2YearDiv.addClass('year-title year-neighbor2 hidden-sm hidden-xs');
            next2YearDiv.text(this.options.startYear + 2);

            if (this.options.maxDate != null && this.options.maxDate < new Date(this.options.startYear + 2, 0, 1)) {
                next2YearDiv.addClass('disabled');
            }

            headerTable.append(next2YearDiv);

            var nextDiv = $(document.createElement('th'));
            nextDiv.addClass('next');

            if (this.options.maxDate != null && this.options.maxDate < new Date(this.options.startYear + 1, 0, 1)) {
                nextDiv.addClass('disabled');
            }

            var nextIcon = $(document.createElement('span'));
            nextIcon.addClass('glyphicon glyphicon-chevron-right');

            nextDiv.append(nextIcon);

            headerTable.append(nextDiv);

            header.append(headerTable);

            this.element.append(header);
        },
        _renderBody: function () {
            var monthsDiv = $(document.createElement('div'));
            monthsDiv.addClass('months-container');

            for (var m = 0; m < 12; m++) {
                /* Container */
                var monthDiv = $(document.createElement('div'));
                monthDiv.addClass('month-container');
                monthDiv.data('month-id', m);

                var firstDate = new Date(this.options.startYear, m, 1);

                var table = $(document.createElement('table'));
                table.addClass('month');

                /* Month header */
                var thead = $(document.createElement('thead'));

                var titleRow = $(document.createElement('tr'));

                var titleCell = $(document.createElement('th'));
                titleCell.addClass('month-title');
                titleCell.attr('colspan', this.options.displayWeekNumber ? 8 : 7);
                titleCell.text(dates[this.options.language].months[m]);

                titleRow.append(titleCell);
                thead.append(titleRow);

                var headerRow = $(document.createElement('tr'));

                if (this.options.displayWeekNumber) {
                    var weekNumberCell = $(document.createElement('th'));
                    weekNumberCell.addClass('week-number');
                    weekNumberCell.text(dates[this.options.language].weekShort);
                    headerRow.append(weekNumberCell);
                }

                var weekStart = this.options.weekStart ? this.options.weekStart : dates[this.options.language].weekStart;
                var d = weekStart;
                do
                {
                    var headerCell = $(document.createElement('th'));
                    headerCell.addClass('day-header');
                    headerCell.text(dates[this.options.language].daysMin[d]);

                    if (this._isHidden(d)) {
                        headerCell.addClass('hidden');
                    }

                    headerRow.append(headerCell);

                    d++;
                    if (d >= 7)
                        d = 0;
                }
                while (d != weekStart)

                thead.append(headerRow);
                table.append(thead);

                /* Days */
                var currentDate = new Date(firstDate.getTime());
                var lastDate = new Date(this.options.startYear, m + 1, 0);

                while (currentDate.getDay() != weekStart) {
                    currentDate.setDate(currentDate.getDate() - 1);
                }

                while (currentDate <= lastDate) {
                    var row = $(document.createElement('tr'));

                    if (this.options.displayWeekNumber) {
                        var weekNumberCell = $(document.createElement('td'));
                        weekNumberCell.addClass('week-number');
                        weekNumberCell.text(this.getWeekNumber(currentDate));
                        row.append(weekNumberCell);
                    }

                    do
                    {
                        var cell = $(document.createElement('td'));
                        cell.addClass('day');

                        if (this._isHidden(currentDate.getDay())) {
                            cell.addClass('hidden');
                        }

                        if (currentDate < firstDate) {
                            cell.addClass('old');
                        }
                        else if (currentDate > lastDate) {
                            cell.addClass('new');
                        }
                        else {
                            if (this._isDisabled(currentDate)) {
                                cell.addClass('disabled');
                            }

                            var cellContent = $(document.createElement('div'));
                            cellContent.addClass('day-content');
                            cellContent.text(currentDate.getDate());
                            cell.append(cellContent);

                            if (this.options.customDayRenderer) {
                                this.options.customDayRenderer(cellContent, currentDate);
                            }
                        }

                        row.append(cell);

                        currentDate.setDate(currentDate.getDate() + 1);
                    }
                    while (currentDate.getDay() != weekStart)

                    table.append(row);
                }

                monthDiv.append(table);

                monthsDiv.append(monthDiv);
            }

            this.element.append(monthsDiv);
        },
        _renderDataSource: function () {
            var _this = this;
            if (this.options.dataSource != null && this.options.dataSource.length > 0) {
                this.element.find('.month-container').each(function () {
                    var month = $(this).data('month-id');

                    var firstDate = new Date(_this.options.startYear, month, 1);
                    var lastDate = new Date(_this.options.startYear, month + 1, 1);

                    if ((_this.options.minDate == null || lastDate > _this.options.minDate) && (_this.options.maxDate == null || firstDate <= _this.options.maxDate)) {
                        var monthData = [];

                        for (var i = 0; i < _this.options.dataSource.length; i++) {
                            if (!(_this.options.dataSource[i].startDate >= lastDate) || (_this.options.dataSource[i].endDate < firstDate)) {
                                monthData.push(_this.options.dataSource[i]);
                            }
                        }

                        if (monthData.length > 0) {
                            $(this).find('.day-content').each(function () {
                                var currentDate = new Date(_this.options.startYear, month, $(this).text());
                                var nextDate = new Date(_this.options.startYear, month, currentDate.getDate() + 1);

                                var dayData = [];

                                if ((_this.options.minDate == null || currentDate >= _this.options.minDate) && (_this.options.maxDate == null || currentDate <= _this.options.maxDate)) {
                                    for (var i = 0; i < monthData.length; i++) {
                                        if (monthData[i].startDate < nextDate && monthData[i].endDate >= currentDate) {
                                            dayData.push(monthData[i]);
                                        }
                                    }

                                    if (dayData.length > 0 && (_this.options.displayDisabledDataSource || !_this._isDisabled(currentDate))) {
                                        _this._renderDataSourceDay($(this), currentDate, dayData);
                                    }
                                }
                            });
                        }
                    }
                });
            }
        },
        _renderDataSourceDay: function (elt, currentDate, events) {
            switch (this.options.style) {
                case 'border':
                    var weight = 0;

                    if (events.length == 1) {
                        weight = 4;
                    }
                    else if (events.length <= 3) {
                        weight = 2;
                    }
                    else {
                        elt.parent().css('box-shadow', 'inset 0 -4px 0 0 black');
                    }

                    if (weight > 0) {
                        var boxShadow = '';

                        for (var i = 0; i < events.length; i++) {
                            if (boxShadow != '') {
                                boxShadow += ",";
                            }

                            boxShadow += 'inset 0 -' + (parseInt(i) + 1) * weight + 'px 0 0 ' + events[i].color;
                        }

                        elt.parent().css('box-shadow', boxShadow);
                    }
                    break;

                case 'background':
                    elt.parent().css('background-color', events[events.length - 1].color);

                    var currentTime = currentDate.getTime();

                    if (events[events.length - 1].startDate.getTime() == currentTime) {
                        elt.parent().addClass('day-start');

                        if (events[events.length - 1].startHalfDay || this.options.alwaysHalfDay) {
                            elt.parent().addClass('day-half');

                            // Find color for other half
                            var otherColor = 'transparent';
                            for (var i = events.length - 2; i >= 0; i--) {
                                if (events[i].startDate.getTime() != currentTime || (!events[i].startHalfDay && !this.options.alwaysHalfDay)) {
                                    otherColor = events[i].color;
                                    break;
                                }
                            }

                            elt.parent().css('background', 'linear-gradient(-45deg, ' + events[events.length - 1].color + ', ' + events[events.length - 1].color + ' 49%, ' + otherColor + ' 51%, ' + otherColor + ')');
                        }
                        else if (this.options.roundRangeLimits) {
                            elt.parent().addClass('round-left');
                        }
                    }
                    else if (events[events.length - 1].endDate.getTime() == currentTime) {
                        elt.parent().addClass('day-end');

                        if (events[events.length - 1].endHalfDay || this.options.alwaysHalfDay) {
                            elt.parent().addClass('day-half');

                            // Find color for other half
                            var otherColor = 'transparent';
                            for (var i = events.length - 2; i >= 0; i--) {
                                if (events[i].endDate.getTime() != currentTime || (!events[i].endHalfDay && !this.options.alwaysHalfDay)) {
                                    otherColor = events[i].color;
                                    break;
                                }
                            }

                            elt.parent().css('background', 'linear-gradient(135deg, ' + events[events.length - 1].color + ', ' + events[events.length - 1].color + ' 49%, ' + otherColor + ' 51%, ' + otherColor + ')');
                        }
                        else if (this.options.roundRangeLimits) {
                            elt.parent().addClass('round-right');
                        }
                    }
                    break;

                case 'custom':
                    if (this.options.customDataSourceRenderer) {
                        this.options.customDataSourceRenderer.call(this, elt, currentDate, events);
                    }
                    break;
            }
        },
        _applyEvents: function () {
            var _this = this;

            /* Header buttons */
            this.element.find('.year-neighbor, .year-neighbor2').click(function () {
                if (!$(this).hasClass('disabled')) {
                    _this.setYear(parseInt($(this).text()));
                }
            });

            this.element.find('.calendar-header .prev').click(function () {
                if (!$(this).hasClass('disabled')) {
                    _this.element.find('.months-container').animate({'margin-left': '100%'}, 100, function () {
                        _this.element.find('.months-container').css('visibility', 'hidden');
                        _this.element.find('.months-container').css('margin-left', '0');

                        setTimeout(function () {
                            _this.setYear(_this.options.startYear - 1);
                        }, 50);
                    });
                }
            });

            this.element.find('.calendar-header .next').click(function () {
                if (!$(this).hasClass('disabled')) {
                    _this.element.find('.months-container').animate({'margin-left': '-100%'}, 100, function () {
                        _this.element.find('.months-container').css('visibility', 'hidden');
                        _this.element.find('.months-container').css('margin-left', '0');

                        setTimeout(function () {
                            _this.setYear(_this.options.startYear + 1);
                        }, 50);
                    });
                }
            });

            var cells = this.element.find('.day:not(.old, .new, .disabled)');

            /* Click on date */
            cells.click(function (e) {
                e.stopPropagation();
                var date = _this._getDate($(this));
                _this._triggerEvent('clickDay', {
                    element: $(this),
                    which: e.which,
                    date: date,
                    events: _this.getEvents(date)
                });
            });

            /* Click right on date */

            cells.bind('contextmenu', function (e) {
                if (_this.options.enableContextMenu) {
                    e.preventDefault();
                    if (_this.options.contextMenuItems.length > 0) {
                        _this._openContextMenu($(this));
                    }
                }

                var date = _this._getDate($(this));
                _this._triggerEvent('dayContextMenu', {
                    element: $(this),
                    date: date,
                    events: _this.getEvents(date)
                });
            });

            /* Range selection */
            if (this.options.enableRangeSelection) {
                cells.mousedown(function (e) {
                    if (e.which == 1) {
                        var currentDate = _this._getDate($(this));

                        if (_this.options.allowOverlap || _this.getEvents(currentDate).length == 0) {
                            _this._mouseDown = true;
                            _this._rangeStart = _this._rangeEnd = currentDate;
                            _this._refreshRange();
                        }
                    }
                });

                cells.mouseenter(function (e) {
                    if (_this._mouseDown) {
                        var currentDate = _this._getDate($(this));

                        if (!_this.options.allowOverlap) {
                            var newDate = new Date(_this._rangeStart.getTime());

                            if (newDate < currentDate) {
                                var nextDate = new Date(newDate.getFullYear(), newDate.getMonth(), newDate.getDate() + 1);
                                while (newDate < currentDate) {
                                    if (_this.getEvents(nextDate).length > 0) {
                                        break;
                                    }

                                    newDate.setDate(newDate.getDate() + 1);
                                    nextDate.setDate(nextDate.getDate() + 1);
                                }
                            }
                            else {
                                var nextDate = new Date(newDate.getFullYear(), newDate.getMonth(), newDate.getDate() - 1);
                                while (newDate > currentDate) {
                                    if (_this.getEvents(nextDate).length > 0) {
                                        break;
                                    }

                                    newDate.setDate(newDate.getDate() - 1);
                                    nextDate.setDate(nextDate.getDate() - 1);
                                }
                            }

                            currentDate = newDate;
                        }

                        var oldValue = _this._rangeEnd;
                        _this._rangeEnd = currentDate;

                        if (oldValue.getTime() != _this._rangeEnd.getTime()) {
                            _this._refreshRange();
                        }
                    }
                });

                $(window).mouseup(function (e) {
                    if (_this._mouseDown) {
                        _this._mouseDown = false;
                        _this._refreshRange();

                        var minDate = _this._rangeStart < _this._rangeEnd ? _this._rangeStart : _this._rangeEnd;
                        var maxDate = _this._rangeEnd > _this._rangeStart ? _this._rangeEnd : _this._rangeStart;

                        _this._triggerEvent('selectRange', {
                            startDate: minDate,
                            endDate: maxDate,
                            events: _this.getEventsOnRange(minDate, new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate() + 1))
                        });
                    }
                });
            }

            /* Hover date */
            cells.mouseenter(function (e) {
                if (!_this._mouseDown) {
                    var date = _this._getDate($(this));
                    _this._triggerEvent('mouseOnDay', {
                        element: $(this),
                        date: date,
                        events: _this.getEvents(date)
                    });
                }
            });

            cells.mouseleave(function (e) {
                var date = _this._getDate($(this));
                _this._triggerEvent('mouseOutDay', {
                    element: $(this),
                    date: date,
                    events: _this.getEvents(date)
                });
            });

            /* Responsive management */

            setInterval(function () {
                var calendarSize = $(_this.element).width();
                var monthSize = $(_this.element).find('.month').first().width() + 10;
                var monthContainerClass = 'month-container';

                if (monthSize * 6 < calendarSize) {
                    monthContainerClass += ' col-xs-2';
                }
                else if (monthSize * 4 < calendarSize) {
                    monthContainerClass += ' col-xs-3';
                }
                else if (monthSize * 3 < calendarSize) {
                    monthContainerClass += ' col-xs-4';
                }
                else if (monthSize * 2 < calendarSize) {
                    monthContainerClass += ' col-xs-6';
                }
                else {
                    monthContainerClass += ' col-xs-12';
                }

                $(_this.element).find('.month-container').attr('class', monthContainerClass);
            }, 300);
        },
        _refreshRange: function () {
            var _this = this;

            this.element.find('td.day.range').removeClass('range')
            this.element.find('td.day.range-start').removeClass('range-start');
            this.element.find('td.day.range-end').removeClass('range-end');

            if (this._mouseDown) {
                var beforeRange = true;
                var afterRange = false;
                var minDate = _this._rangeStart < _this._rangeEnd ? _this._rangeStart : _this._rangeEnd;
                var maxDate = _this._rangeEnd > _this._rangeStart ? _this._rangeEnd : _this._rangeStart;

                this.element.find('.month-container').each(function () {
                    var monthId = $(this).data('month-id');
                    if (minDate.getMonth() <= monthId && maxDate.getMonth() >= monthId) {
                        $(this).find('td.day:not(.old, .new)').each(function () {
                            var date = _this._getDate($(this));
                            if (date >= minDate && date <= maxDate) {
                                $(this).addClass('range');

                                if (date.getTime() == minDate.getTime()) {
                                    $(this).addClass('range-start');
                                }

                                if (date.getTime() == maxDate.getTime()) {
                                    $(this).addClass('range-end');
                                }
                            }
                        });
                    }
                });
            }
        },
        _openContextMenu: function (elt) {
            var contextMenu = $('.calendar-context-menu');

            if (contextMenu.length > 0) {
                contextMenu.hide();
                contextMenu.empty();
            }
            else {
                contextMenu = $(document.createElement('div'));
                contextMenu.addClass('calendar-context-menu');
                $('body').append(contextMenu);
            }

            var date = this._getDate(elt);
            var events = this.getEvents(date);

            for (var i = 0; i < events.length; i++) {
                var eventItem = $(document.createElement('div'));
                eventItem.addClass('item');
                eventItem.css('border-left', '4px solid ' + events[i].color);

                var eventItemContent = $(document.createElement('div'));
                eventItemContent.addClass('content');
                eventItemContent.text(events[i].name);

                eventItem.append(eventItemContent);

                var icon = $(document.createElement('span'));
                icon.addClass('glyphicon glyphicon-chevron-right');

                eventItem.append(icon);

                this._renderContextMenuItems(eventItem, this.options.contextMenuItems, events[i]);

                contextMenu.append(eventItem);
            }

            if (contextMenu.children().length > 0) {
                contextMenu.css('left', elt.offset().left + 25 + 'px');
                contextMenu.css('top', elt.offset().top + 25 + 'px');
                contextMenu.show();

                $(window).one('mouseup', function () {
                    contextMenu.hide();
                });
            }
        },
        _renderContextMenuItems: function (parent, items, evt) {
            var subMenu = $(document.createElement('div'));
            subMenu.addClass('submenu');

            for (var i = 0; i < items.length; i++) {
                if (!items[i].visible || items[i].visible(evt)) {
                    var menuItem = $(document.createElement('div'));
                    menuItem.addClass('item');

                    var menuItemContent = $(document.createElement('div'));
                    menuItemContent.addClass('content');
                    menuItemContent.text(items[i].text);

                    menuItem.append(menuItemContent);

                    if (items[i].click) {
                        (function (index) {
                            menuItem.click(function () {
                                items[index].click(evt);
                            });
                        })(i);
                    }

                    var icon = $(document.createElement('span'));
                    icon.addClass('glyphicon glyphicon-chevron-right');

                    menuItem.append(icon);

                    if (items[i].items && items[i].items.length > 0) {
                        this._renderContextMenuItems(menuItem, items[i].items, evt);
                    }

                    subMenu.append(menuItem);
                }
            }

            if (subMenu.children().length > 0) {
                parent.append(subMenu);
            }
        },
        _getColor: function (colorString) {
            var div = $('<div />');
            div.css('color', colorString);

        },
        _getDate: function (elt) {
            var day = elt.children('.day-content').text();
            var month = elt.closest('.month-container').data('month-id');
            var year = this.options.startYear;

            return new Date(year, month, day);
        },
        _triggerEvent: function (eventName, parameters) {
            var event = $.Event(eventName);

            for (var i in parameters) {
                event[i] = parameters[i];
            }

            this.element.trigger(event);

            return event;
        },
        _isDisabled: function (date) {
            if ((this.options.minDate != null && date < this.options.minDate) || (this.options.maxDate != null && date > this.options.maxDate)) {
                return true;
            }

            if (this.options.disabledWeekDays.length > 0) {
                for (var d = 0; d < this.options.disabledWeekDays.length; d++) {
                    if (date.getDay() == this.options.disabledWeekDays[d]) {
                        return true;
                    }
                }
            }

            if (this.options.disabledDays.length > 0) {
                for (var d = 0; d < this.options.disabledDays.length; d++) {
                    if (date.getTime() == this.options.disabledDays[d].getTime()) {
                        return true;
                    }
                }
            }

            return false;
        },
        _isHidden: function (day) {
            if (this.options.hiddenWeekDays.length > 0) {
                for (var d = 0; d < this.options.hiddenWeekDays.length; d++) {
                    if (day == this.options.hiddenWeekDays[d]) {
                        return true;
                    }
                }
            }

            return false;
        },
        getWeekNumber: function (date) {
            var tempDate = new Date(date.getTime());
            tempDate.setHours(0, 0, 0, 0);
            tempDate.setDate(tempDate.getDate() + 3 - (tempDate.getDay() + 6) % 7);
            var week1 = new Date(tempDate.getFullYear(), 0, 4);
            return 1 + Math.round(((tempDate.getTime() - week1.getTime()) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
        },
        getEvents: function (date) {
            return this.getEventsOnRange(date, new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1));
        },
        getEventsOnRange: function (startDate, endDate) {
            var events = [];

            if (this.options.dataSource && startDate && endDate) {
                for (var i = 0; i < this.options.dataSource.length; i++) {
                    if (this.options.dataSource[i].startDate < endDate && this.options.dataSource[i].endDate >= startDate) {
                        events.push(this.options.dataSource[i]);
                    }
                }
            }

            return events;
        },
        getYear: function () {
            return this.options.startYear;
        },
        setYear: function (year) {
            var parsedYear = parseInt(year);
            if (!isNaN(parsedYear)) {
                this.options.startYear = parsedYear;

                this.element.empty();

                if (this.options.displayHeader) {
                    this._renderHeader();
                }

                var eventResult = this._triggerEvent('yearChanged', {
                    currentYear: this.options.startYear,
                    preventRendering: false
                });

                if (!eventResult.preventRendering) {
                    this.render();
                }
            }
        },
        getMinDate: function () {
            return this.options.minDate;
        },
        setMinDate: function (date, preventRendering) {
            if (date instanceof Date) {
                this.options.minDate = date;

                if (!preventRendering) {
                    this.render();
                }
            }
        },
        getMaxDate: function () {
            return this.options.maxDate;
        },
        setMaxDate: function (date, preventRendering) {
            if (date instanceof Date) {
                this.options.maxDate = date;

                if (!preventRendering) {
                    this.render();
                }
            }
        },
        getStyle: function () {
            return this.options.style;
        },
        setStyle: function (style, preventRendering) {
            this.options.style = style == 'background' || style == 'border' || style == 'custom' ? style : 'border';

            if (!preventRendering) {
                this.render();
            }
        },
        getAllowOverlap: function () {
            return this.options.allowOverlap;
        },
        setAllowOverlap: function (allowOverlap) {
            this.options.allowOverlap = allowOverlap;
        },
        getDisplayWeekNumber: function () {
            return this.options.displayWeekNumber;
        },
        setDisplayWeekNumber: function (displayWeekNumber, preventRendering) {
            this.options.displayWeekNumber = displayWeekNumber;

            if (!preventRendering) {
                this.render();
            }
        },
        getDisplayHeader: function () {
            return this.options.displayHeader;
        },
        setDisplayHeader: function (displayHeader, preventRendering) {
            this.options.displayHeader = displayHeader;

            if (!preventRendering) {
                this.render();
            }
        },
        getDisplayDisabledDataSource: function () {
            return this.options.displayDisabledDataSource;
        },
        setDisplayDisabledDataSource: function (displayDisabledDataSource, preventRendering) {
            this.options.displayDisabledDataSource = displayDisabledDataSource;

            if (!preventRendering) {
                this.render();
            }
        },
        getAlwaysHalfDay: function () {
            return this.options.alwaysHalfDay;
        },
        setAlwaysHalfDay: function (alwaysHalfDay, preventRendering) {
            this.options.alwaysHalfDay = alwaysHalfDay;

            if (!preventRendering) {
                this.render();
            }
        },
        getEnableRangeSelection: function () {
            return this.options.enableRangeSelection;
        },
        setEnableRangeSelection: function (enableRangeSelection, preventRendering) {
            this.options.enableRangeSelection = enableRangeSelection;

            if (!preventRendering) {
                this.render();
            }
        },
        getDisabledDays: function () {
            return this.options.disabledDays;
        },
        setDisabledDays: function (disabledDays, preventRendering) {
            this.options.disabledDays = disabledDays instanceof Array ? disabledDays : [];

            if (!preventRendering) {
                this.render();
            }
        },
        getDisabledWeekDays: function () {
            return this.options.disabledWeekDays;
        },
        setDisabledWeekDays: function (disabledWeekDays, preventRendering) {
            this.options.disabledWeekDays = disabledWeekDays instanceof Array ? disabledWeekDays : [];

            if (!preventRendering) {
                this.render();
            }
        },
        getHiddenWeekDays: function () {
            return this.options.hiddenWeekDays;
        },
        setHiddenWeekDays: function (hiddenWeekDays, preventRendering) {
            this.options.hiddenWeekDays = hiddenWeekDays instanceof Array ? hiddenWeekDays : [];

            if (!preventRendering) {
                this.render();
            }
        },
        getRoundRangeLimits: function () {
            return this.options.roundRangeLimits;
        },
        setRoundRangeLimits: function (roundRangeLimits, preventRendering) {
            this.options.roundRangeLimits = roundRangeLimits;

            if (!preventRendering) {
                this.render();
            }
        },
        getEnableContextMenu: function () {
            return this.options.enableContextMenu;
        },
        setEnableContextMenu: function (enableContextMenu, preventRendering) {
            this.options.enableContextMenu = enableContextMenu;

            if (!preventRendering) {
                this.render();
            }
        },
        getContextMenuItems: function () {
            return this.options.contextMenuItems;
        },
        setContextMenuItems: function (contextMenuItems, preventRendering) {
            this.options.contextMenuItems = contextMenuItems instanceof Array ? contextMenuItems : [];

            if (!preventRendering) {
                this.render();
            }
        },
        getCustomDayRenderer: function () {
            return this.options.customDayRenderer;
        },
        setCustomDayRenderer: function (customDayRenderer, preventRendering) {
            this.options.customDayRenderer = $.isFunction(customDayRenderer) ? customDayRenderer : null;

            if (!preventRendering) {
                this.render();
            }
        },
        getCustomDataSourceRenderer: function () {
            return this.options.customDataSourceRenderer;
        },
        setCustomDataSourceRenderer: function (customDataSourceRenderer, preventRendering) {
            this.options.customDataSourceRenderer = $.isFunction(customDataSourceRenderer) ? customDataSourceRenderer : null;

            if (!preventRendering) {
                this.render();
            }
        },
        getLanguage: function () {
            return this.options.language;
        },
        setLanguage: function (language, preventRendering) {
            if (language != null && dates[language] != null) {
                this.options.language = language;

                if (!preventRendering) {
                    this.render();
                }
            }
        },
        getDataSource: function () {
            return this.options.dataSource;
        },
        setDataSource: function (dataSource, preventRendering) {
            this.options.dataSource = dataSource instanceof Array ? dataSource : [];
            this._initializeDatasourceColors();

            if (!preventRendering) {
                this.render();
            }
        },
        getWeekStart: function () {
            return this.options.weekStart ? this.options.weekStart : dates[this.options.language].weekStart;
        },
        setWeekStart: function (weekStart, preventRendering) {
            this.options.weekStart = !isNaN(parseInt(weekStart)) ? parseInt(weekStart) : null;

            if (!preventRendering) {
                this.render();
            }
        },
        addEvent: function (evt, preventRendering) {
            this.options.dataSource.push(evt);

            if (!preventRendering) {
                this.render();
            }
        }
    }

    $.fn.calendar = function (options) {
        var calendar = new Calendar($(this), options);
        $(this).data('calendar', calendar);
        return calendar;
    }

    /* Events binding management */
    $.fn.yearChanged = function (fct) {
        $(this).bind('yearChanged', fct);
    }
    $.fn.renderEnd = function (fct) {
        $(this).bind('renderEnd', fct);
    }
    $.fn.clickDay = function (fct) {
        $(this).bind('clickDay', fct);
    }
    $.fn.dayContextMenu = function (fct) {
        $(this).bind('dayContextMenu', fct);
    }
    $.fn.selectRange = function (fct) {
        $(this).bind('selectRange', fct);
    }
    $.fn.mouseOnDay = function (fct) {
        $(this).bind('mouseOnDay', fct);
    }
    $.fn.mouseOutDay = function (fct) {
        $(this).bind('mouseOutDay', fct);
    }

    var dates = $.fn.calendar.dates = {
        en: {
            days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            daysMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
            months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
            monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            weekShort: 'W',
            weekStart: 0
        }
    };

    var colors = $.fn.calendar.colors = ['#2C8FC9', '#9CB703', '#F5BB00', '#FF4A32', '#B56CE2', '#45A597'];

    $(function () {
        $('[data-provide="calendar"]').each(function () {
            $(this).calendar();
        });
    });
}(window.jQuery));
var calendarHandler;

(function ($) {
    "use strict";
    var CalendarHandler = function () {
        var self = this;
        this.daysString = "zile";
        this.highlightedDates = [
            {
                "tooltip": "Anul nou",
                "date": "01 Jan 2018"
            },
            {
                "tooltip": "A doua zi de Anul nou",
                "date": "02 Jan 2018"
            },
            {
                "tooltip": "Ziua Unirii",
                "date": "24 Jan 2018"
            },
            {
                "tooltip": "Prima zi de Paști",
                "date": "08 Apr 2018"
            },
            {
                "tooltip": "A doua zi de Paști",
                "date": "09 Apr 2018"
            },
            {
                "tooltip": "Ziua Muncii",
                "date": "1 May 2018"
            },
            {
                "tooltip": "Prima zi de Rusalii",
                "date": "27 May 2018"
            },
            {
                "tooltip": "A doua zi de Rusalii",
                "date": "28 May 2018"
            },
            {
                "tooltip": "Ziua Copilului",
                "date": "01 Jun 2018"
            },
            {
                "tooltip": "Adormirea Maicii Domnului",
                "date": "15 Aug 2018"
            },
            {
                "tooltip": "Sfântul Apostol Andrei",
                "date": "30 Nov 2018"
            },
            {
                "tooltip": "Ziua Naţională a României",
                "date": "01 Dec 2018"
            },
            {
                "tooltip": "Prima zi de Crăciun",
                "date": "25 Dec 2018"
            },
            {
                "tooltip": "A doua zi de Crăciun",
                "date": "26 Dec 2018"
            }];
        this.workingDaysByMonth = [];

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.calendarBlock = $('.calendar-block');
        };

        this.handleEvents = function () {
            if (this.calendarBlock.length > 0) {
                var startingYear = 2018;
                var allHolidays = {};
                this.highlightedDates.forEach(function (item, index) {
                    var date = new Date(item.date);
                    allHolidays[date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate()] = 1;
                });

                self.calendarBlock.calendar({
                    startYear: startingYear,
                    displayHeader: false,
                    language: 'ro',
                    weekStart: 1,
                    customDayRenderer: function (element, date) {
                        var day = date.getDay();
                        var currentMonth = date.getMonth();
                        var attrDate = date.getFullYear() + "-" + (currentMonth + 1) + "-" + date.getDate();

                        if (!((day === 6) || (day === 0)) && !(allHolidays[attrDate])) {
                            if (!self.workingDaysByMonth[currentMonth]) {
                                self.workingDaysByMonth[currentMonth] = 0;
                            }

                            self.workingDaysByMonth[currentMonth]++;
                        }
                        element.attr("id", attrDate);
                    }
                });


                this.highlightedDates.forEach(function (item, index) {
                    var date = new Date(item.date);
                    var elementId = "#" + date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
                    var element = $(elementId).attr("title", item.tooltip).addClass("active");

                    element.tooltip();
                });
                self.calendarBlock.find('.month-container').find(".month").each(function (index) {
                    var currentMonth = $(this);
                    var text = self.workingDaysByMonth[index] + " " + self.daysString;
                    var element = $("<span>").text(text);
                    currentMonth.append(element)
                });

            }
        };
    };

    calendarHandler = new CalendarHandler();

    $(document).ready(function () {
        calendarHandler.ready();
    });
})(jQuery);

;(function ($) {
    $.fn.calendar.dates['ro'] = {
        days: ["Duminica", "Luni", "Marti", "Miercuri", "Joi", "Vineri", "Sambata", "Duminica"],
        daysShort: ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sam", "Dum"],
        daysMin: ["D", "L", "M", "M", "J", "V", "S", "D"],
        months: ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"],
        monthsShort: ["Ian", "Feb", "Mar", "Apr", "Mai", "Iun", "Iul", "Aug", "Sep", "Oct", "Noi", "Dec"],
        weekShort: 'S',
        weekStart: 1
    };
}(jQuery));

;(function ($) {
    $.fn.calendar.dates['en'] = {
        days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        daysMin: ["S", "M", "T", "W", "T", "F", "S", "S"],
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        weekShort: 'W',
        weekStart: 1
    };
}(jQuery));
var calendarPageHandler;

(function ($) {
    "use strict";
    var CalendarPageHandler = function () {
        var self = this;
        this.daysString = "zile lucrătoare";
        this.highlightedDates2022 = [
            {
                "tooltip": "Anul nou",
                "date": "01 Jan 2022"
            },
            {
                "tooltip": "Anul nou",
                "date": "02 Jan 2022"
            },
            {
                "tooltip": "Ziua Unirii Principatelor Române",
                "date": "24 Jan 2022"
            },
            {
                "tooltip": "Vinerea Mare",
                "date": "22 Apr 2022"
            },

            {
                "tooltip": "Paște ortodox",
                "date": "24 Apr 2022"
            },
            {
                "tooltip": "Paște ortodox",
                "date": "25 Apr 2022"
            },
            {
                "tooltip": "Ziua Muncii",
                "date": "01 May 2022"
            },
            {
                "tooltip": "Ziua Copilului",
                "date": "01 Jun 2022"
            },
            {
                "tooltip": "Rusalii",
                "date": "12 Jun 2022"
            },
            {
                "tooltip": "A doua zi de Rusalii",
                "date": "13 Jun 2022"
            },
            {
                "tooltip": "Adormirea Maicii Domnului",
                "date": "15 Aug 2022"
            },
            {
                "tooltip": "Sfântul Andrei",
                "date": "30 Nov 2022"
            },
            {
                "tooltip": "Ziua Națională a României",
                "date": "1 Dec 2022"
            },
            {
                "tooltip": "Crăciunul",
                "date": "25 Dec 2022"
            },
            {
                "tooltip": "Crăciunul",
                "date": "26 Dec 2022"
            }];
        this.workingDaysByMonth = [];
        var startingYear;
        var allHolidays;

        this.ready = function () {
            if ($('.lp-calendar-block').length > 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.calendar2022 = $('.calendar-2022');
        };

        this.handleEvents = function () {
            if (this.calendar2022.length > 0) {
                this.drawCalendarByYear(this.calendar2022, this.highlightedDates2022, 2022);
            }
        };

        this.drawCalendarByYear = function (page, highlightedDates, year) {
            startingYear = year;
            allHolidays = {};
            highlightedDates.forEach(function (item, index) {
                var date = new Date(item.date);
                allHolidays[date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate()] = 1;
            });
            page.calendar({
                startYear: startingYear,
                displayHeader: false,
                language: 'ro',
                weekStart: 1,
                customDayRenderer: function (element, date) {
                    var day = date.getDay();
                    var currentMonth = date.getMonth();
                    var attrDate = date.getFullYear() + "-" + (currentMonth + 1) + "-" + date.getDate();

                    if (!((day === 6) || (day === 0)) && !(allHolidays[attrDate])) {
                        if (!self.workingDaysByMonth[currentMonth]) {
                            self.workingDaysByMonth[currentMonth] = 0;
                        }

                        self.workingDaysByMonth[currentMonth]++;
                    }
                    element.attr("id", attrDate);
                }
            });
            highlightedDates.forEach(function (item, index) {
                var date = new Date(item.date);
                var elementId = "#" + date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
                var element = $(elementId).attr("title", item.tooltip).addClass("active");
                element.tooltip();
            });
            page.find('.month-container').find(".month").each(function (index) {
                var currentMonth = $(this);
                var text = self.workingDaysByMonth[index] + " " + self.daysString;
                var element = $("<span>").text(text);
                //currentMonth.append(element);
                element.appendTo(currentMonth.find('.month-title'));
            });
        };
    };

    calendarPageHandler = new CalendarPageHandler();

    $(document).ready(function () {
        calendarPageHandler.ready();
    });
})(jQuery);

;(function ($) {
    $.fn.calendar.dates['ro'] = {
        days: ["Duminica", "Luni", "Marti", "Miercuri", "Joi", "Vineri", "Sambata", "Duminica"],
        daysShort: ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sam", "Dum"],
        daysMin: ["D", "L", "M", "M", "J", "V", "S", "D"],
        months: ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"],
        monthsShort: ["Ian", "Feb", "Mar", "Apr", "Mai", "Iun", "Iul", "Aug", "Sep", "Oct", "Noi", "Dec"],
        weekShort: 'S',
        weekStart: 1
    };
}(jQuery));

;(function ($) {
    $.fn.calendar.dates['en'] = {
        days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        daysMin: ["S", "M", "T", "W", "T", "F", "S", "S"],
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        weekShort: 'W',
        weekStart: 1
    };
}(jQuery));

var cpHandler;

(function ($) {
    "use strict";
    var CpHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.windowWidth = $(window).width();
            this.cpForm = $('#comnerciantiParteneri');
            this.firstGroup = this.cpForm.find('.form-group').first();
            this.firstInput = this.firstGroup.find('input');
            this.selectInput = this.cpForm.find('.select');
            this.mapHandler = $("#mapHandler");
        };

        this.handleEvents = function () {
            if (self.cpForm.length > 0) {

                if (self.windowWidth < 992) {
                    self.selectInput.each(function () {
                        var selectParent = $(this);
                        var select = selectParent.find('select');
                        var defaultOption = select.find('option').first();
                        defaultOption.html('');
                    });
                }

                self.firstInput.on('change', function () {
                    var inputValue = $(this).val();
                    var label = $(this).siblings('.input-label');
                    self.checkInputValue(inputValue, label);
                });

                self.selectInput.each(function () {
                    var selectParent = $(this);
                    var select = selectParent.find('select');
                    var label = select.siblings('.input-label');
                    select.on('change', function () {
                        var selectValue = $(this).val();
                        console.log(selectValue);
                        self.checkInputValue(selectValue, label);
                    });
                });
            }

            if (self.mapHandler.length > 0) {
                self.mapHandler.on('click', function () {
                    var button = $(this);
                    var rightParent = button.parents('.right');
                    var leftSibling = rightParent.siblings('.left');
                    rightParent.toggleClass('expand');
                    leftSibling.toggleClass('collapsed');
                });
            }
        };

        this.checkInputValue = function (inputValue, sibling) {
            if (inputValue) {
                sibling.hide();
            } else {
                sibling.show();
            }
        };

    };

    cpHandler = new CpHandler();

    $(document).ready(function () {
        cpHandler.ready();
    });
})(jQuery);
var dfHandler;

(function ($) {
    "use strict";
    var DfHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.specialistForm = $('.specialist-form');
            this.question = this.specialistForm.find('.question');
            this.questionFormAction = this.question.find('.question-form-action');
        };

        this.handleEvents = function () {
            if (this.specialistForm.length > 0) {
                this.questionFormAction.on('click', function () {
                    var raspundeBt = $(this);
                    var form = $(this).siblings('form');
                    raspundeBt.fadeOut();
                    form.fadeIn();
                });
            }
        };
    };

    dfHandler = new DfHandler();

    $(document).ready(function () {
        dfHandler.ready();
    });
})(jQuery);
var economyHandler;

(function ($) {
    "use strict";
    var EconomyHandler = function () {
        var self = this;

        this.valoareTichet = 15.09;
        this.nrSalariati = 1;
        this.zileLucratoare = 21;
        this.impozitVenitProcent = 0.16;

        this.impozitVenit = 0;
        this.valoareImpozabila = 0;
        this.valoareaNeta = 0;

        this.bonusValoareSalarialaBruta = 0;
        this.bonusTaxeSocialePatronaleProcent = 0;
        this.bonusTaxeSocialePatronale = 0;
        this.bonusTotalCheltuieliLunare = 0;

        this.sumaTaxeSocialeSalarialeProcent = 0.165;
        this.sumaTaxeSocialePatronaleMinimeProcent = 0.23;
        this.sumaTaxeSocialeSalariale = 0;
        this.sumaValoareSalarialaBruta = 0;
        this.sumaTaxeSocialePatronaleMinime = 0;
        this.sumaTotalCheltuieliLunareMinime = 0;

        this.economieLunaraRealizata = 0;
        this.economieLunaraTaxeSociale = 0;


        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
            this.handleForm();
        };

        this.handleDOM = function () {
            this.economyWrapper = $('.simulator-economii');
            this.economyForm = $('#economyCalculator');
            this.parentTable = this.economyWrapper.find('.table-content');
            this.economyTable = this.parentTable.find('table');
            this.nrSalariatiInput = this.economyForm.find('#nrSalariati');
            this.nrZileInput = this.economyForm.find('#zileLucratoare');
            //
        };

        this.handleEvents = function () {
            if (self.economyForm.length > 0) {
                self.economyForm.validate({
                    rules: {
                        nrSalariati: {
                            required: true
                        },
                        zileLucratoare: {
                            required: true
                        }
                    },
                    messages: {
                        nrSalariati: {
                            required: 'Obligatoriu'
                        },
                        zileLucratoare: {
                            required: 'Obligatoriu'
                        }
                    },
                    submitHandler: function (form, event) {
                        event.preventDefault();
                        console.log('Validation done');

                        self.nrSalariati = parseInt(self.nrSalariatiInput.val());
                        self.zileLucratoare = parseInt(self.nrZileInput.val());

                        self.handleForm();
                    }
                })
            }
        };
        this.handleForm = function () {
            this.valoareImpozabila = this.valoareTichet * this.nrSalariati * this.zileLucratoare;
            this.impozitVenit = this.impozitVenitProcent * this.valoareImpozabila;
            this.valoareaNeta = this.valoareImpozabila - this.impozitVenit;
            this.bonusValoareSalarialaBruta = this.valoareaNeta + this.impozitVenit;
            this.bonusTaxeSocialePatronale = this.bonusTaxeSocialePatronaleProcent * this.bonusTaxeSocialePatronale;
            this.bonusTotalCheltuieliLunare = this.bonusTaxeSocialePatronale + this.bonusValoareSalarialaBruta;
            this.valoareImpozabila = this.impozitVenit + this.valoareaNeta;
            this.sumaTaxeSocialeSalariale = this.valoareImpozabila / (1 - this.sumaTaxeSocialeSalarialeProcent) - this.valoareImpozabila;
            this.sumaValoareSalarialaBruta = this.sumaTaxeSocialeSalariale + this.valoareImpozabila;
            this.sumaTaxeSocialePatronaleMinime = this.sumaValoareSalarialaBruta * this.sumaTaxeSocialePatronaleMinimeProcent;
            this.sumaTotalCheltuieliLunareMinime = this.sumaTaxeSocialePatronaleMinime + this.sumaValoareSalarialaBruta;
            this.economieLunaraRealizata = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;
            this.economieLunaraTaxeSociale = 100 * (this.sumaTaxeSocialeSalarialeProcent + this.sumaTaxeSocialePatronaleMinimeProcent);

            // update table
            $('.nr-salariati').text(this.nrSalariati);
            $('.zile-lucratoare').text(this.zileLucratoare);
            $('.valoare-impozabila').text(this.valoareImpozabila);
            $('.impozit-venit').text(this.roundValue(this.impozitVenit));
            $('.valoare-neta').text(this.roundValue(this.valoareaNeta));
            $('#sumaTaxeSocialeSalariale').text(this.roundValue(this.sumaTaxeSocialeSalariale));
            $('#bonusValoareSalarialaBruta').text(this.roundValue(this.bonusValoareSalarialaBruta));
            $('#sumaValoareSalarialaBruta').text(this.roundValue(this.sumaValoareSalarialaBruta));
            $('#sumaTaxeSocialePatronaleMinime').text(this.roundValue(this.sumaTaxeSocialePatronaleMinime));
            $('#bonusTotalCheltuieliLunare').text(this.roundValue(this.bonusTotalCheltuieliLunare));
            $('#sumaTotalCheltuieliLunareMinime').text(this.roundValue(this.sumaTotalCheltuieliLunareMinime));
            $('#economieLunaraRealizata').text(this.roundValue(this.economieLunaraRealizata));
            $('#economieLunaraTaxeSociale').text(Math.round(this.economieLunaraTaxeSociale) + ' %');
        };

        this.roundValue = function (value) {
            return (Math.round(value * 100) / 100).toFixed(2);
        };
    };

    economyHandler = new EconomyHandler();

    $(document).ready(function () {
        economyHandler.ready();
    });
})(jQuery);
var economySimulatorDigitization;

(function ($) {
    "use strict";
    var EconomySimulatorDigitization = function () {
        var self = this;

        this.impozitVenitProcent = 0.10;
        this.zileLucratoare = 22;
        this.impozitVenit = 0;
        this.valoareImpozabila = 0;
        this.valoareaNeta = 0;
        this.bonusValoareSalarialaBruta = 0;
        this.bonusTaxeSocialePatronaleProcent = 0;
        this.bonusTaxeSocialePatronale = 0;
        this.bonusTotalCheltuieliLunare = 0;

        this.sumaTaxeSocialeSalarialeProcent = 0.35;
        this.sumaTaxeSocialePatronaleMinimeProcent = 0.0225;
        this.sumaTaxeSocialeSalariale = 0;
        this.sumaValoareSalarialaBruta = 0;
        this.sumaTaxeSocialePatronaleMinime = 0;
        this.sumaTotalCheltuieliLunareMinime = 0;

        this.economieLunaraRealizata = 0;
        this.economieLunaraTaxeSociale = 0;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.digitizationSimulator = $('#digitizationSimulator');

            this.noEmployees = $('#noEmployees');
            this.noEmployeesVal = $('#noEmployeesVal');

            this.workingDays = $('#workingDays');
            this.workingDaysValue = $('#workingDaysValue');

            this.valoareaNominala = $('#valoareaNominala');
            this.valoareaNominalaValue = $('#valoareaNominalaValue');

            this.valueElt = $('.value');
        };

        this.handleEvents = function () {
            if (this.digitizationSimulator.length != 0) {

                // Init tbe economy Gift simulator
                this.simulatorGiftEconomy();

                // init "Valoare nominala" slider
                this.initRangeSlider(this.valoareaNominala, this.valoareaNominalaValue);
                // init "Nuamr angajati" range slider
                this.initRangeSlider(this.noEmployees, this.noEmployeesVal);

                /**
                 * Loop through every input
                 * and validate if the value entered is within the set range
                 */
                this.valueElt.each(function (index, item) {
                    $(item).on('change', function () {
                        var elt = $(this);
                        var max = $(item).attr('max');
                        self.validateMax(elt, max);
                    });
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.noEmployeesVal.on('change', function () {
                    var noEmployeesCurrentVal = $(this).val();
                    self.noEmployees.val(noEmployeesCurrentVal).change();
                    self.simulatorGiftEconomy();
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.workingDaysValue.on('change', function () {
                    var workingDaysCurrentVal = $(this).val();
                    self.workingDays.val(workingDaysCurrentVal).change();
                    self.simulatorGiftEconomy();
                });
            }
        };

        /**
         * Function to validate if the value entered is within the set range
         * @param input
         * @param max
         */
        this.validateMax = function (input, max) {
            var value = input.val();
            if (parseInt(value) > parseInt(max)) {
                input.addClass('error');
            } else {
                input.removeClass('error');
            }
        };

        /**
         * Function to init the range slider with predefined options
         * @param parent
         * @param input
         */
        this.initRangeSlider = function (parent, input) {
            parent.rangeslider({

                // Feature detection the default is `true`.
                // Set this to `false` if you want to use
                // the polyfill also in Browsers which support
                // the native <input type="range"> element.
                polyfill: false,

                // Default CSS classes
                rangeClass: 'rangeslider',
                disabledClass: 'rangeslider--disabled',
                horizontalClass: 'rangeslider--horizontal',
                verticalClass: 'rangeslider--vertical',
                fillClass: 'rangeslider__fill',
                handleClass: 'rangeslider__handle',

                // Callback function
                onSlide: function (position, value) {
                    input.val(value);
                    self.simulatorGiftEconomy();
                }
            });
        };

        /**
         * Function that updates all the calculations values from
         * Economy Gift Simulator
         */
        this.simulatorGiftEconomy = function () {

            this.nrSalariati = this.noEmployeesVal.val();
            this.valoareTichet = this.valoareaNominalaValue.val();

            this.valoareImpozabila = this.valoareTichet * this.nrSalariati * this.zileLucratoare;
            this.impozitVenit = this.impozitVenitProcent * this.valoareImpozabila;
            this.valoareaNeta = this.valoareImpozabila - this.impozitVenit;

            this.bonusValoareSalarialaBruta = this.valoareaNeta + this.impozitVenit;
            this.bonusTaxeSocialePatronale = this.bonusTaxeSocialePatronaleProcent * this.bonusTaxeSocialePatronale;
            this.bonusTotalCheltuieliLunare = this.bonusTaxeSocialePatronale + this.bonusValoareSalarialaBruta;
            this.valoareImpozabila = this.impozitVenit + this.valoareaNeta;
            this.sumaTaxeSocialeSalariale = this.valoareImpozabila / (1 - this.sumaTaxeSocialeSalarialeProcent) - this.valoareImpozabila;
            this.sumaValoareSalarialaBruta = this.sumaTaxeSocialeSalariale + this.valoareImpozabila;
            this.sumaTaxeSocialePatronaleMinime = this.sumaValoareSalarialaBruta * this.sumaTaxeSocialePatronaleMinimeProcent;
            this.sumaTotalCheltuieliLunareMinime = this.sumaTaxeSocialePatronaleMinime + this.sumaValoareSalarialaBruta;
            this.economieLunaraRealizata = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;
            this.economieLunaraTaxeSociale = 100 * (this.sumaTaxeSocialeSalarialeProcent + this.sumaTaxeSocialePatronaleMinimeProcent);

            // update the HTML elements
            $('#mealTickets').text((parseFloat(this.economieLunaraRealizata)).toFixed(2));
            $('#grossSalary').text(this.economieLunaraRealizata.toFixed(2));
        };
    };

    economySimulatorDigitization = new EconomySimulatorDigitization();

    $(document).ready(function () {
        economySimulatorDigitization.ready();
    });
})(jQuery);



var economySimulatorPersonnas;

(function ($) {
    "use strict";
    var EconomySimulatorPersonnas = function () {
        var self = this;

        this.valoareTichet = 20.01;
        // this.nrSalariati = 10;
        // this.zileLucratoare = 21;
        this.impozitVenitProcent = 0.10;

        this.impozitVenit = 0;
        this.valoareImpozabila = 0;
        this.valoareaNeta = 0;

        this.impozitPeVenitSalarialProcent = 0.10;
        this.bonusImpozitVenitSalarial = 0;
        this.sumaImpozitVenitSalarial = 0;
        this.bonusValoareImpozabila = 0;
        this.sumaValoareImpozabila = 0;

        this.bonusValoareSalarialaBruta = 0;
        this.bonusTaxeSocialePatronaleProcent = 0;
        this.bonusTaxeSocialePatronale = 0;
        this.bonusTotalCheltuieliLunare = 0;

        this.sumaTaxeSocialeSalarialeProcent = 0.35;
        this.sumaTaxeSocialePatronaleMinimeProcent = 0.0225;
        this.sumaTaxeSocialeSalariale = 0;
        this.sumaValoareSalarialaBruta = 0;
        this.sumaTaxeSocialePatronaleMinime = 0;
        this.sumaTotalCheltuieliLunareMinime = 0;

        this.economieLunaraRealizata = 0;
        this.economieLunaraTaxeSociale = 0;

        this.ready = function () {
            if ($('.economySimulator').length !== 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.decrement = $('.decrement');
            this.increment = $('.increment');

            this.noEmployees = $('#employeesRange');
            this.nrSalariatiInput = $('#employeesValue');

            this.workingDays = $('#workingDaysRange');
            this.nrZileInput = $('#workingDays');
            this.valueElt = $('.value');
        };

        this.handleEvents = function () {
            // Init tbe economy Gift simulator
            this.simulatorGiftEconomy();

            // init "Nuamr angajati" range slider
            this.initRangeSlider(this.noEmployees, this.nrSalariatiInput);
            // init "Zile lucratoare" slider
            this.initRangeSlider(this.workingDays, this.nrZileInput);

            /**
             * Loop through every input
             * and validate if the value entered is within the set range
             */
            this.valueElt.each(function (index, item) {
                $(item).on('change', function () {
                    var elt = $(this);
                    var max = $(item).attr('max');
                    self.validateMax(elt, max);
                });
            });

            /**
             * Listen to change event
             * 1. Update the range slider
             * 2. Update the simulator values
             */
            this.nrSalariatiInput.on('change', function () {
                var noEmployeesCurrentVal = $(this).val();
                self.nrSalariati = noEmployeesCurrentVal;
                self.noEmployees.val(noEmployeesCurrentVal).change();
                self.simulatorGiftEconomy();
            });

            /**
             * Listen to change event
             * 1. Update the range slider
             * 2. Update the simulator values
             */
            this.nrZileInput.on('change', function () {
                var workingDaysCurrentVal = $(this).val();
                self.zileLucratoare = workingDaysCurrentVal;
                self.workingDays.val(workingDaysCurrentVal).change();
                self.simulatorGiftEconomy();
            });

            // Decrement input value
            this.decrement.on('click', function () {
                var elt = $(this);
                var input = elt.siblings('input');
                input.val(parseInt(input.val()) - 1);
                input.change();
            });

            // Increment input value
            this.increment.on('click', function () {
                    var elt = $(this);
                    var input = elt.siblings('input');
                    input.val(parseInt(input.val()) + 1);
                    input.change();
                });
        };

        /**
         * Function to validate if the value entered is within the set range
         * @param input
         * @param max
         */
        this.validateMax = function (input, max) {
            var value = input.val();
            if (parseInt(value) > parseInt(max)) {
                input.addClass('error');
            } else {
                input.removeClass('error');
            }
        };

        /**
         * Function to init the range slider with predefined options
         * @param parent
         * @param input
         */
        this.initRangeSlider = function (parent, input) {
            parent.rangeslider({

                // Feature detection the default is `true`.
                // Set this to `false` if you want to use
                // the polyfill also in Browsers which support
                // the native <input type="range"> element.
                polyfill: false,

                // Default CSS classes
                rangeClass: 'rangeslider',
                disabledClass: 'rangeslider--disabled',
                horizontalClass: 'rangeslider--horizontal',
                verticalClass: 'rangeslider--vertical',
                fillClass: 'rangeslider__fill',
                handleClass: 'rangeslider__handle',

                // Callback function
                onInit: function () {
                    // $('.rangeslider__handle').css('left', '-1px');
                },

                // Callback function
                onSlide: function (position, value) {
                    input.val(value);
                    if (input.attr('id') === 'workingDays') {
                        self.zileLucratoare = value;
                    }
                    if (input.attr('id') === 'employeesValue') {
                        self.nrSalariati = value;
                    }
                    self.simulatorGiftEconomy();
                }
            });
        };

        /**
         * Function that updates all the calculations values from
         * Economy Gift Simulator
         */
        this.simulatorGiftEconomy = function () {

            if (this.nrSalariati) {
                this.nrSalariatiInput.val(this.nrSalariati);
                this.nrZileInput.val(this.zileLucratoare);
            } else {
                this.nrSalariati = 1;
                this.zileLucratoare = 21;
            }

            this.valoareImpozabila = this.valoareTichet * this.nrSalariati * this.zileLucratoare;
            this.impozitVenit = this.impozitVenitProcent * this.valoareImpozabila;
            this.valoareaNeta = this.valoareImpozabila - this.impozitVenit;

            this.bonusValoareSalarialaBruta = this.valoareaNeta + this.impozitVenit;
            this.bonusTaxeSocialePatronale = this.bonusTaxeSocialePatronaleProcent * this.bonusTaxeSocialePatronale;
            this.bonusTotalCheltuieliLunare = this.bonusTaxeSocialePatronale + this.bonusValoareSalarialaBruta;
            this.valoareImpozabila = this.impozitVenit + this.valoareaNeta;
            this.sumaTaxeSocialeSalariale = this.valoareImpozabila / (1 - this.sumaTaxeSocialeSalarialeProcent) - this.valoareImpozabila;
            this.sumaValoareSalarialaBruta = this.sumaTaxeSocialeSalariale + this.valoareImpozabila;
            this.sumaTaxeSocialePatronaleMinime = this.sumaValoareSalarialaBruta * this.sumaTaxeSocialePatronaleMinimeProcent;
            this.sumaTotalCheltuieliLunareMinime = this.sumaTaxeSocialePatronaleMinime + this.sumaValoareSalarialaBruta;
            this.economieLunaraRealizata = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;
            this.economieLunaraTaxeSociale = 100 * (this.sumaTaxeSocialeSalarialeProcent + this.sumaTaxeSocialePatronaleMinimeProcent);

            // update results
            $('#sumaTotalCheltuieliLunareMinime').text(this.roundValue(this.sumaTotalCheltuieliLunareMinime));
            $('#economieLunaraRealizata').text(this.roundValue(this.economieLunaraRealizata));
        };

        this.roundValue = function (value) {
            return (Math.round(value * 100) / 100).toFixed(2);
        };
    };

    economySimulatorPersonnas = new EconomySimulatorPersonnas();

    $(document).ready(function () {
        economySimulatorPersonnas.ready();
    });
})(jQuery);

var economySimulatorV3;

(function ($) {
    "use strict";
    var EconomySimulatorV3 = function () {
        var self = this;

        this.valoareTichet = 20.01;
        this.impozitVenitProcent = 0.10;

        this.impozitVenit = 0;
        this.valoareImpozabila = 0;
        this.valoareaNeta = 0;
        this.bonusValoareSalarialaBruta = 0;
        this.bonusTaxeSocialePatronaleProcent = 0;
        this.bonusTaxeSocialePatronale = 0;
        this.bonusTotalCheltuieliLunare = 0;

        this.sumaTaxeSocialeSalarialeProcent = 0.35;
        this.sumaTaxeSocialePatronaleMinimeProcent = 0.0225;
        this.sumaTaxeSocialeSalariale = 0;
        this.sumaValoareSalarialaBruta = 0;
        this.sumaTaxeSocialePatronaleMinime = 0;
        this.sumaTotalCheltuieliLunareMinime = 0;

        this.economieLunaraRealizata = 0;
        this.economieLunaraTaxeSociale = 0;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.economySimulator = $('#economySimulator');

            this.noEmployees = $('#noEmployees');
            this.noEmployeesVal = $('#noEmployeesVal');

            this.workingDays = $('#workingDays');
            this.workingDaysValue = $('#workingDaysValue');
            this.valueElt = $('.value');
        };

        this.handleEvents = function () {
            if (this.economySimulator.length != 0) {

                // Init tbe economy Gift simulator
                this.simulatorGiftEconomy();

                // init "Nuamr angajati" range slider
                this.initRangeSlider(this.noEmployees, this.noEmployeesVal);
                // init "Zile lucratoare" slider
                this.initRangeSlider(this.workingDays, this.workingDaysValue);

                /**
                 * Loop through every input
                 * and validate if the value entered is within the set range
                 */
                this.valueElt.each(function (index, item) {
                    $(item).on('change', function () {
                        var elt = $(this);
                        var max = $(item).attr('max');
                        self.validateMax(elt, max);
                    });
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.noEmployeesVal.on('change', function () {
                    var noEmployeesCurrentVal = $(this).val();
                    self.noEmployees.val(noEmployeesCurrentVal).change();
                    self.simulatorGiftEconomy();
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.workingDaysValue.on('change', function () {
                    var workingDaysCurrentVal = $(this).val();
                    self.workingDays.val(workingDaysCurrentVal).change();
                    self.simulatorGiftEconomy();
                });

            }
        };

        /**
         * Function to validate if the value entered is within the set range
         * @param input
         * @param max
         */
        this.validateMax = function (input, max) {
            var value = input.val();
            if (parseInt(value) > parseInt(max)) {
                input.addClass('error');
            } else {
                input.removeClass('error');
            }
        };

        /**
         * Function to init the range slider with predefined options
         * @param parent
         * @param input
         */
        this.initRangeSlider = function (parent, input) {
            parent.rangeslider({

                // Feature detection the default is `true`.
                // Set this to `false` if you want to use
                // the polyfill also in Browsers which support
                // the native <input type="range"> element.
                polyfill: false,

                // Default CSS classes
                rangeClass: 'rangeslider',
                disabledClass: 'rangeslider--disabled',
                horizontalClass: 'rangeslider--horizontal',
                verticalClass: 'rangeslider--vertical',
                fillClass: 'rangeslider__fill',
                handleClass: 'rangeslider__handle',

                // Callback function
                onInit: function () {
                    // $('.rangeslider__handle').css('left', '-1px');
                },

                // Callback function
                onSlide: function (position, value) {
                    input.val(value);
                    self.simulatorGiftEconomy();
                }
            });
        };

        /**
         * Function that updates all the calculations values from
         * Economy Gift Simulator
         */
        this.simulatorGiftEconomy = function () {

            this.nrSalariati = this.noEmployeesVal.val();
            this.zileLucratoare = this.workingDaysValue.val();

            this.valoareImpozabila = this.valoareTichet * this.nrSalariati * this.zileLucratoare;
            this.impozitVenit = this.impozitVenitProcent * this.valoareImpozabila;
            this.valoareaNeta = this.valoareImpozabila - this.impozitVenit;

            this.bonusValoareSalarialaBruta = this.valoareaNeta + this.impozitVenit;
            this.bonusTaxeSocialePatronale = this.bonusTaxeSocialePatronaleProcent * this.bonusTaxeSocialePatronale;
            this.bonusTotalCheltuieliLunare = this.bonusTaxeSocialePatronale + this.bonusValoareSalarialaBruta;
            this.valoareImpozabila = this.impozitVenit + this.valoareaNeta;
            this.sumaTaxeSocialeSalariale = this.valoareImpozabila / (1 - this.sumaTaxeSocialeSalarialeProcent) - this.valoareImpozabila;
            this.sumaValoareSalarialaBruta = this.sumaTaxeSocialeSalariale + this.valoareImpozabila;
            this.sumaTaxeSocialePatronaleMinime = this.sumaValoareSalarialaBruta * this.sumaTaxeSocialePatronaleMinimeProcent;
            this.sumaTotalCheltuieliLunareMinime = this.sumaTaxeSocialePatronaleMinime + this.sumaValoareSalarialaBruta;
            this.economieLunaraRealizata = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;
            this.economieLunaraTaxeSociale = 100 * (this.sumaTaxeSocialeSalarialeProcent + this.sumaTaxeSocialePatronaleMinimeProcent);

            // update the HTML elements
            $('#mealTickets').text((parseFloat(this.economieLunaraRealizata)).toFixed(2));
            $('#grossSalary').text(this.economieLunaraRealizata.toFixed(2));
        };
    };

    economySimulatorV3 = new EconomySimulatorV3();

    $(document).ready(function () {
        economySimulatorV3.ready();
    });
})(jQuery);
var ednredPayHandler;

(function ($) {
    "use strict";
    var EdnredPayHandler = function () {
        var self = this;

        var tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        var firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        var player;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.edenredPayPage = $('.edenred-pay');
            this.playBtn = this.edenredPayPage.find('.play');
            this.howToItem = this.edenredPayPage.find('.ep-how-to .item');
        };

        this.handleEvents = function () {
            if (this.edenredPayPage.length !== 0) {
                /**
                 * On play button click:
                 * - play video
                 * - hide play button
                 */
                this.playBtn.on('click tap', function (e) {
                    e.preventDefault();
                    var btn = $(this);
                    var videoId = btn.data('video-id');
                    btn.fadeOut();

                    self.onYouTubeIframeAPIReady(videoId);
                });
                this.howToItem.first().addClass('active');
                this.howToItem.each(function (index, item) {
                    $(item).find('.title').on('click', function () {
                        var currentItem = $(this).parents('.item');
                        currentItem.siblings('.item').removeClass('active');
                        currentItem.toggleClass('active');
                        setTimeout(function () {
                            $('html, body').animate({
                                scrollTop: currentItem.offset().top - 50
                            }, 450);
                        }, 450)
                    });
                })
            }
        };

        // Youtube video player init
        this.onYouTubeIframeAPIReady = function (vId) {
            player = new YT.Player('player', {
                videoId: vId,
                playerVars: {'autoplay': 1, rel: 0},
                events: {
                    'onReady': onPlayerReady
                }
            });
        };

        // Autoplay video function
        function onPlayerReady(event) {
            event.target.playVideo();
        }
    };

    ednredPayHandler = new EdnredPayHandler();

    $(document).ready(function () {
        ednredPayHandler.ready();
    });
})(jQuery);
var edpsHandler;

(function ($) {
    "use strict";
    var EdpsHandler = function () {
        var self = this;

        this.ytHTML = '<iframe class="embed-responsive-item" src="https://www.youtube.com/embed/rdvaNZkffmY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.edpsPage = $('.edps-pg');
            this.videoWrapper = this.edpsPage.find('.video');
        };

        this.handleEvents = function () {
            if (this.edpsPage.length !== 0) {
                $(this.ytHTML).appendTo(this.videoWrapper);
            }
        };
    };

    edpsHandler = new EdpsHandler();

    $(document).ready(function () {
        edpsHandler.ready();
    });
})(jQuery);
var foodHandler;

(function ($) {
    "use strict";
    var FoodHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.lpFood = $('.lp-food');
            this.anchor = this.lpFood.find('.anchors a');
            this.burger = this.lpFood.find('.burger a');
            this.countersArea = this.lpFood.find('.stats');
            this.counter = this.countersArea.find('li span');
            this.showRegisterForm = this.lpFood.find('#showRegisterForm');
            this.formWrapper = this.lpFood.find('.form-wrapper').first();
            this.flipCards = $('.tips-cards').find('ul ul');
        };

        this.handleEvents = function () {

            if (this.lpFood != null && this.lpFood.length !== 0) {

                // Mobile Menu / Burger event
                this.burger.on('click', function (e) {
                    e.preventDefault();
                    $(this).parents('.header__menu').toggleClass('active');
                });

                // Close mobile menu on scroll or click outside of menu
                $(window).on('scroll', function () {
                    var scroll = $(window).scrollTop();
                    if (scroll >= 1) {
                        $('.header__menu').removeClass('active');
                    }
                });
                $(document).on('click', function (e) {
                    if ($(e.target).closest('.burger').length === 0 && $(e.target).closest('.anchors').length === 0) {
                        $('.header__menu').removeClass('active');
                    }
                });

                // Anchor / Scroll to section event
                this.anchor.on('click', function(e) {
                    e.preventDefault();
                    var pos = $($(this).attr('href')).offset();
                    $('html, body').animate({ scrollTop: pos.top - 80 }, 500);
                });

                // Food in numbers - counters
                this.counter.each(function () {
                    $(this).prop('Counter',0).animate({
                        Counter: $(this).text()
                    }, {
                        duration: 4000,
                        easing: 'swing',
                        step: function (now) {
                            $(this).text(Math.ceil(now));
                        }
                    });
                });

                /**
                 * Function to show/hide
                 * the form wrapper element
                 */
                this.showRegisterForm.on('click tap', function (e) {
                    e.preventDefault();
                    self.formWrapper.toggleClass('active');
                });

                /**
                 * Detect screen resolution
                 * Calculate vertical middle point of screen (in mobile)
                 * Put 'active' class for elements from vertical middle
                 */
                $(window).on('resize scroll', function() {
                    if ($(window).width() < 768) {
                        var mid = $(window).scrollTop() + Math.floor($(window).height() / 2);
                        self.flipCards.each(function() {
                            var element = $(this).offset().top,
                                visibleOffset = $(window).scrollTop() + Math.floor($(window).height() / 2),
                                hideOffset = visibleOffset - $(this).height();
                            if (element <= visibleOffset && element >= hideOffset) {
                                $(this).parents('li').addClass('active');
                            } else {
                                $(this).parents('li').removeClass('active');
                            }
                        });
                    }
                });
            }

        };
    };

    foodHandler = new FoodHandler();

    $(document).ready(function () {
        foodHandler.ready();
    });
})(jQuery);
var frontValidationsHandler;

(function ($) {
    "use strict";
    var FrontValidationsHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.calculeazaBonuri = $("#calculeazaBonuri");
            this.verificaCod = $("#verificaCod");
            this.newsletterForm = $("#newsletterForm");
            this.formularSolicitare = $("#formularSolicitare");
            this.comerciantiParteneriForm = $("#comnerciantiParteneri");
            this.notFoundSearch = $('#not-found-search');
        };

        this.handleEvents = function () {


            if (this.notFoundSearch.length != 0) {
                this.notFoundSearch.validate({
                    rules: {
                        search: {
                            required: true
                        }
                    },
                    messages: {
                        search: {
                            required: 'Introdu termenul cautat'
                        }
                    }
                })
            }

            // add a new rule for validating the select input
            $.validator.addMethod("selectInput", function (value, element, arg) {
                return arg !== value;
            }, "Not default");

            if (self.calculeazaBonuri) {
                self.calculeazaBonuri.validate({
                    rules: {
                        nrSalariati: {
                            required: true
                        },
                        zileLucratoare: {
                            required: true
                        }
                    },
                    messages: {
                        nrSalariati: {
                            required: 'Obligatoriu'
                        },
                        zileLucratoare: {
                            required: 'Obligatoriu'
                        }
                    }
                })
            }

            if (self.verificaCod) {
                self.verificaCod.validate({
                    rules: {
                        codExpediere: {
                            required: true
                        }
                    },
                    messages: {
                        codExpediere: {
                            required: 'Obligatoriu'
                        }
                    }
                });
            }

            if (self.newsletterForm) {
                self.newsletterForm.validate({
                    rules: {
                        numePrenume: {
                            required: true
                        },
                        adresaEmail: {
                            required: true,
                            email: true
                        },
                        termeniSiConditii: {
                            required: true
                        }
                    },
                    messages: {
                        numePrenume: {
                            required: 'Obligatoriu'
                        },
                        adresaEmail: {
                            required: 'Obligatoriu',
                            email: "Email invalid"
                        },
                        termeniSiConditii: {
                            required: 'Obligatoriu'
                        }
                    },
                    errorPlacement: function (error, element) {
                        if (element.attr("name") == "termeniSiConditii") {
                            error.appendTo('div.custom-checkbox');
                        } else {
                            error.insertAfter(element)
                        }
                    }
                });
            }

            if (self.formularSolicitare.length > 0) {
                self.formularSolicitare.validate({
                    rules: {
                        tipClient: {
                            required: true,
                            selectInput: "default"
                        },
                        numePrenume: {
                            required: true,
                            minlength: 2
                        },
                        telefon: {
                            required: true
                        },
                        email: {
                            required: true,
                            email: true
                        },
                        cif: {
                            required: true
                        },
                        terms: {
                            required: true
                        }
                    },
                    messages: {
                        tipClient: {
                            required: 'Obligatoriu',
                            selectInput: 'Alege un tip'
                        },
                        numePrenume: {
                            required: 'Obligatoriu',
                            minlength: 'Cel putin 2 caractere'
                        },
                        telefon: {
                            required: 'Obligatoriu'
                        },
                        email: {
                            required: 'Obligatoriu',
                            email: 'Email invalid'
                        },
                        cif: {
                            required: 'Obligatoriu'
                        },
                        terms: {
                            required: 'Obligatoriu'
                        }
                    },
                    errorPlacement: function (error, element) {
                        if (element.attr("name") == "terms") {
                            error.appendTo('div.custom-checkbox');
                        } else {
                            error.insertAfter(element)
                        }
                    }
                });
            }

            if (self.comerciantiParteneriForm.length > 0) {
                self.comerciantiParteneriForm.validate({
                    rules: {
                        denumireComerciant: {
                            required: true,
                            minlength: 2
                        },
                        judet: {
                            required: true,
                            selectInput: 'default'
                        },
                        produsEdenred: {
                            required: true,
                            selectInput: 'default'
                        },
                        tipulComerciantului: {
                            required: true,
                            selectInput: 'default'
                        }
                    },
                    messages: {
                        denumireComerciant: {
                            required: 'Obligatoriu',
                            minlength: 'Cel putin 2 caractere'
                        },
                        judet: {
                            required: 'Obligatoriu',
                            selectInput: 'Alege un judet'
                        },
                        produsEdenred: {
                            required: 'Obligatoriu',
                            selectInput: 'Alege un produs'
                        },
                        tipulComerciantului: {
                            required: 'Obligatoriu',
                            selectInput: 'Alege un tip'
                        }
                    },
                    errorPlacement: function (error, element) {
                        var parentElement = element.parents('.form-group');
                        error.appendTo(parentElement);
                    }
                })
            }
        };
    };

    frontValidationsHandler = new FrontValidationsHandler();

    $(document).ready(function () {
        frontValidationsHandler.ready();
    });
})(jQuery);
var heroCarouselHandler;

(function ($) {
    "use strict";
    var HeroCarouselHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.heroCarousel = $('.hero-carousel');
            this.playButton = $('.play-button');
            this.videoModal = $('.video-modal');
            this.videoIframe = this.videoModal.find('iframe');
            this.testimonialsCarousel = $('.slick-testimonials');
            this.testimonialsItem = this.testimonialsCarousel.find('.item');
            this.testimonialsButton = this.testimonialsItem.find('.button,button');
            this.heroImage = $('.hero-image');
            this.logoCarousel = $('.logo-carousel');
            this.photoCarousel = $('.photo-carousel');
            this.propuneCardurileCarousel = $('.propune-cardurile-carousel');
            this.pageHeaderCarousel = $('.page-header-carousel');
        };

        this.handleEvents = function () {

            this.drawBackgroundImage();

            if (this.pageHeaderCarousel.length != 0) {

                var heroIntro = this.pageHeaderCarousel.find('.item');
                heroIntro.each(function () {
                    var item = $(this);
                    var imageBackground = item.find('.image').attr('data-image-src');
                    item.find('.image').css({
                        'background-image': 'url('+imageBackground+')'
                    });
                });


                this.pageHeaderCarousel.slick({
                    infinite: true,
                    dots: false,
                    arrows: false,
                    adaptiveHeight: true,
                    speed: 500,
                    fade: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    cssEase: 'linear'
                });
            }
            /* ********************
             *   Hero carousel
             * ******************** */
            if (self.heroCarousel) {
                var heroItem = self.heroCarousel.find('.hero-item');
                heroItem.each(function () {
                    var item = $(this);
                    var imgSrc = item.find('.hero-image').attr('data-image-src');
                    item.find('.hero-image').css({
                        'background-image': 'url(' + imgSrc + ')'
                    })
                });
                self.heroCarousel.slick({
                    infinite: true,
                    dots: false,
                    adaptiveHeight: true,
                    speed: 500,
                    fade: true,
                    cssEase: 'linear'
                });
            }


            if (self.playButton.length > 0) {
                self.playButton.on('click', function (e) {
                    var button = $(this);
                    var videoId = button.attr('data-video-id');
                    // fix
                    var iframe = button.parents('.play').siblings('.iframe');
                    button.fadeOut(200);
                    button.parents('.hero-image').addClass('video-play');
                    iframe.fadeIn(200);
                    iframe.find('iframe').attr('src', 'https://www.youtube.com/embed/' + videoId + '?autoplay=1');
                    e.preventDefault();
                    return false;
                });
            }
            if (self.heroImage.length > 0) {
                self.heroImage.on('click', function () {
                    var image = $(this);
                    if (image.hasClass('video-play')) {
                        image.find('.iframe').fadeOut(200).find('iframe').attr('src', '');
                        self.playButton.fadeIn(200);
                    }
                });
            }

            if (self.videoModal) {
                self.videoModal.on('hidden.bs.modal', function () {
                    self.videoIframe.attr('src', '');
                });
            }

            if (self.testimonialsCarousel.length > 0) {
                self.testimonialsCarousel.slick({
                    infinite: true,
                    dots: true,
                    adaptiveHeight: true,
                    speed: 500
                });


                self.testimonialsButton.on('click', function () {
                    var button = $(this);
                    var videoId = button.attr('data-video');
                    var iframe = button.siblings('.iframe');
                    button.fadeOut(200);
                    button.siblings('img').fadeOut(200);
                    iframe.fadeIn(200);
                    iframe.find('iframe').attr('src', 'https://www.youtube.com/embed/' + videoId + '?autoplay=1');
                });
            }

            if (self.propuneCardurileCarousel.length > 0) {
                self.propuneCardurileCarousel.slick({
                    infinite: true,
                    dots: true,
                    adaptiveHeight: true,
                    speed: 500
                });
            }

            if (self.photoCarousel.length > 0) {
                self.photoCarousel.slick({
                    infinite: true,
                    dots: true,
                    speed: 500,
                    arrows: true,
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    appendDots: $(".custom-pagination").first(),
                    customPaging: function(slick,index) {
                        return '<a href="#">' + (index + 1) + '</a>';
                    },
                    responsive: [
                        {
                            breakpoint: 1200,
                            settings: {
                                slidesToShow: 4,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 992,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 480,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });

                if (self.photoCarousel.siblings("nav")) {
                    self.photoCarousel.siblings("nav").find("a").on("click", function(e) {
                        e.preventDefault();
                    });
                }
            }

            // logo carousel
            if (self.logoCarousel.length > 0) {
                self.logoCarousel.slick({
                    infinite: true,
                    dots: false,
                    speed: 500,
                    arrows: true,
                    slidesToShow: 6,
                    slidesToScroll: 1,
                    responsive: [
                        {
                            breakpoint: 1200,
                            settings: {
                                slidesToShow: 6,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 992,
                            settings: {
                                slidesToShow: 4,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 480,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });
            }
        };

        this.drawBackgroundImage = function () {
            $('[data-image-src]').each(function () {
                var imgSrc = $(this).attr('data-image-src');
                if (imgSrc) {
                    $(this).css({
                        'background': 'url(' + imgSrc + ') no-repeat center center/cover'
                    });
                }
            });

        };
    };

    heroCarouselHandler = new HeroCarouselHandler();

    $(document).ready(function () {
        heroCarouselHandler.ready();
    });

})(jQuery);
var ipHandler;

(function ($) {
    "use strict";
    var IpHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.institutionSection = $('.institution-section');
            this.institution = this.institutionSection.find('.scroll-to');
        };

        this.handleEvents = function () {
            this.institution.each(function () {
                var a = $(this);
                a.on('click', function (e) {
                    e.preventDefault();
                    var sectionId = $(this).attr('href');
                    $('html, body').animate({
                        scrollTop: $(sectionId).offset().top - 75
                    }, 300);
                })
            });
        };
    };

    ipHandler = new IpHandler();

    $(document).ready(function () {
        ipHandler.ready();
    });
})(jQuery);
/**
* jQuery asPaginator v0.3.3
* https://github.com/amazingSurge/jquery-asPaginator
*
* Copyright (c) amazingSurge
* Released under the LGPL-3.0 license
*/
!function(t,e){if("function"==typeof define&&define.amd)define(["jquery"],e);else if("undefined"!=typeof exports)e(require("jquery"));else{var i={exports:{}};e(t.jQuery),t.jqueryAsPaginatorEs=i.exports}}(this,function(t){"use strict";function e(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function i(t,e){var i=this,s=Date.now||function(){return(new Date).getTime()},n=void 0,a=void 0,o=void 0,r=void 0,l=0,u=function(){l=s(),n=null,r=t.apply(a,o),n||(a=o=null)};return function(){for(var c=arguments.length,f=Array(c),h=0;h<c;h++)f[h]=arguments[h];var d=s(),p=e-(d-l);return a=i,o=f,p<=0||p>e?(n&&(clearTimeout(n),n=null),l=d,r=t.apply(a,o),n||(a=o=null)):n||(n=setTimeout(u,p)),r}}var s=function(t){return t&&t.__esModule?t:{default:t}}(t),n=function(){function t(t,e){for(var i=0;i<e.length;i++){var s=e[i];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(t,s.key,s)}}return function(e,i,s){return i&&t(e.prototype,i),s&&t(e,s),e}}(),a={namespace:"asPaginator",currentPage:1,itemsPerPage:10,visibleNum:5,resizeThrottle:250,disabledClass:"asPaginator_disable",activeClass:"asPaginator_active",tpl:function(){return"<ul>{{first}}{{prev}}{{lists}}{{next}}{{last}}</ul>"},skin:null,components:{first:!0,prev:!0,next:!0,last:!0,lists:!0},onInit:null,onReady:null,onChange:null},o={},r=function(){function t(i,n,r){e(this,t),this.element=i,this.$element=(0,s.default)(i).empty(),this.options=s.default.extend({},a,r),this.namespace=this.options.namespace,this.currentPage=this.options.currentPage||1,this.itemsPerPage=this.options.itemsPerPage,this.totalItems=n,this.totalPages=this.getTotalPages(),this.isOutOfBounds()&&(this.currentPage=this.totalPages),this.initialized=!1,this.components=o,this.$element.addClass(this.namespace),this.options.skin&&this.$element.addClass(this.options.skin),this.classes={disabled:this.options.disabledClass,active:this.options.activeClass},this.disabled=!1,this._trigger("init"),this.init()}return n(t,[{key:"init",value:function(){var t=this;t.visible=t.getVisible(),s.default.each(this.options.components,function(e,i){if(null===i||!1===i)return!1;t.components[e].init(t)}),t.createHtml(),t.bindEvents(),t.goTo(t.currentPage),t.initialized=!0,"number"!=typeof this.options.visibleNum&&(0,s.default)(window).on("resize",i(function(){t.resize()},this.options.resizeTime)),this._trigger("ready")}},{key:"createHtml",value:function(){var t=this,e=void 0;t.contents=t.options.tpl();for(var i=t.contents.match(/\{\{([^\}]+)\}\}/g).length,n=void 0,a=0;a<i;a++)"namespace"!==(n=t.contents.match(/\{\{([^\}]+)\}\}/))[1]?this.options.components[n[1]]&&(e=t.components[n[1]].opts.tpl.call(t),t.contents=t.contents.replace(n[0],e)):t.contents=t.contents.replace(n[0],t.namespace);t.$element.append((0,s.default)(t.contents))}},{key:"bindEvents",value:function(){var t=this;s.default.each(this.options.components,function(e,i){if(null===i||!1===i)return!1;t.components[e].bindEvents(t)})}},{key:"unbindEvents",value:function(){var t=this;s.default.each(this.options.components,function(e,i){if(null===i||!1===i)return!1;t.components[e].unbindEvents(t)})}},{key:"resize",value:function(){var t=this;t._trigger("resize"),t.goTo(t.currentPage),t.visible=t.getVisible(),s.default.each(this.options.components,function(e,i){if(null===i||!1===i)return!1;void 0!==t.components[e].resize&&t.components[e].resize(t)})}},{key:"getVisible",value:function(){var t=(0,s.default)("body, html").width(),e=0;return"number"!=typeof this.options.visibleNum?s.default.each(this.options.visibleNum,function(i,s){t>i&&(e=s)}):e=this.options.visibleNum,e}},{key:"calculate",value:function(t,e,i){var s=1,n=1;return t<=i+2&&(s=0),t+i+1>=e&&(n=0),{left:s,right:n}}},{key:"goTo",value:function(t){if((t=Math.max(1,Math.min(t,this.totalPages)))===this.currentPage&&!0===this.initialized)return!1;this.$element.find("."+this.classes.disabled).removeClass(this.classes.disabled),t===this.totalPages&&(this.$element.find("."+this.namespace+"-next").addClass(this.classes.disabled),this.$element.find("."+this.namespace+"-last").addClass(this.classes.disabled)),1===t&&(this.$element.find("."+this.namespace+"-prev").addClass(this.classes.disabled),this.$element.find("."+this.namespace+"-first").addClass(this.classes.disabled)),this.currentPage=t,this.initialized&&this._trigger("change",t)}},{key:"prev",value:function(){return!!this.hasPreviousPage()&&(this.goTo(this.getPreviousPage()),!0)}},{key:"next",value:function(){return!!this.hasNextPage()&&(this.goTo(this.getNextPage()),!0)}},{key:"goFirst",value:function(){return this.goTo(1)}},{key:"goLast",value:function(){return this.goTo(this.totalPages)}},{key:"update",value:function(t,e){var i={};"string"==typeof t?i[t]=e:i=t;for(var s in i)if(Object.hasOwnProperty.call(i,s))switch(s){case"totalItems":this.totalItems=i[s];break;case"itemsPerPage":this.itemsPerPage=i[s];break;case"currentPage":this.currentPage=i[s]}this.totalPages=this.totalPages()}},{key:"isOutOfBounds",value:function(){return this.currentPage>this.totalPages}},{key:"getItemsPerPage",value:function(){return this.itemsPerPage}},{key:"getTotalItems",value:function(){return this.totalItems}},{key:"getTotalPages",value:function(){return this.totalPages=Math.ceil(this.totalItems/this.itemsPerPage),this.lastPage=this.totalPages,this.totalPages}},{key:"getCurrentPage",value:function(){return this.currentPage}},{key:"hasPreviousPage",value:function(){return this.currentPage>1}},{key:"getPreviousPage",value:function(){return!!this.hasPreviousPage()&&this.currentPage-1}},{key:"hasNextPage",value:function(){return this.currentPage<this.totalPages}},{key:"getNextPage",value:function(){return!!this.hasNextPage()&&this.currentPage+1}},{key:"enable",value:function(){this.disabled&&(this.disabled=!1,this.$element.removeClass(this.classes.disabled),this.bindEvents()),this._trigger("enable")}},{key:"disable",value:function(){!0!==this.disabled&&(this.disabled=!0,this.$element.addClass(this.classes.disabled),this.unbindEvents()),this._trigger("disable")}},{key:"destroy",value:function(){this.$element.removeClass(this.classes.disabled),this.unbindEvents(),this.$element.data("asPaginator",null),this._trigger("destroy")}},{key:"_trigger",value:function(t){for(var e=arguments.length,i=Array(e>1?e-1:0),s=1;s<e;s++)i[s-1]=arguments[s];var n=[this].concat(i);this.$element.trigger("asPaginator::"+t,n);var a="on"+(t=t.replace(/\b\w+\b/g,function(t){return t.substring(0,1).toUpperCase()+t.substring(1)}));"function"==typeof this.options[a]&&this.options[a].apply(this,i)}},{key:"eventName",value:function(t){if("string"!=typeof t||""===t)return"."+this.options.namespace;for(var e=(t=t.split(" ")).length,i=0;i<e;i++)t[i]=t[i]+"."+this.options.namespace;return t.join(" ")}}],[{key:"registerComponent",value:function(t,e){o[t]=e}},{key:"setDefaults",value:function(t){s.default.extend(a,s.default.isPlainObject(t)&&t)}}]),t}();r.registerComponent("prev",{defaults:{tpl:function(){return'<li class="'+this.namespace+'-prev"><a>Prev</a></li>'}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.prev);this.opts=e},bindEvents:function(t){this.$prev=t.$element.find("."+t.namespace+"-prev"),this.$prev.on("click.asPaginator",s.default.proxy(t.prev,t))},unbindEvents:function(){this.$prev.off("click.asPaginator")}}),r.registerComponent("next",{defaults:{tpl:function(){return'<li class="'+this.namespace+'-next"><a>Next</a></li>'}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.next);this.opts=e},bindEvents:function(t){this.$next=t.$element.find("."+t.namespace+"-next"),this.$next.on("click.asPaginator",s.default.proxy(t.next,t))},unbindEvents:function(){this.$next.off("click.asPaginator")}}),r.registerComponent("first",{defaults:{tpl:function(){return'<li class="'+this.namespace+'-first"><a>First</a></li>'}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.first);this.opts=e},bindEvents:function(t){this.$first=t.$element.find("."+t.namespace+"-first"),this.$first.on("click.asPaginator",s.default.proxy(t.goFirst,t))},unbindEvents:function(){this.$first.off("click.asPaginator")}}),r.registerComponent("last",{defaults:{tpl:function(){return'<li class="'+this.namespace+'-last"><a>Last</a></li>'}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.last);this.opts=e},bindEvents:function(t){this.$last=t.$element.find("."+t.namespace+"-last"),this.$last.on("click.asPaginator",s.default.proxy(t.goLast,t))},unbindEvents:function(){this.$last.off("click.asPaginator")}}),r.registerComponent("lists",{defaults:{tpl:function(){var t="",e=this.currentPage>=this.visible?this.currentPage%this.visible:this.currentPage;e=0===e?this.visible:e;for(var i=1;i<e;i++)t+='<li class="'+this.namespace+'-items" data-value="'+(this.currentPage-e+i)+'"><a href="#">'+(this.currentPage-e+i)+"</a></li>";t+='<li class="'+this.namespace+"-items "+this.classes.active+'" data-value="'+this.currentPage+'"><a href="#">'+this.currentPage+"</a></li>";for(var s=this.currentPage+1,n=s+this.visible-e-1>this.totalPages?this.totalPages:s+this.visible-e-1;s<=n;s++)t+='<li class="'+this.namespace+'-items" data-value="'+s+'"><a href="#">'+s+"</a></li>";return t}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.lists);this.opts=e,t.itemsTpl=this.opts.tpl.call(t)},bindEvents:function(t){var e=this;this.$items=t.$element.find("."+t.namespace+"-items"),t.$element.on("click",this.$items,function(e){var i=(0,s.default)(e.target).parent().data("value")||(0,s.default)(e.target).data("value");return void 0!==i&&(""!==i&&void t.goTo(i))}),e.render(t),t.$element.on("asPaginator::change",function(){e.render(t)})},unbindEvents:function(t){t.$element.off("click",this.$items)},resize:function(t){this.render(t)},render:function(t){var e=t.currentPage,i=void 0,n=this,a=this.$items.removeClass(t.classes.active);s.default.each(a,function(n,a){if((0,s.default)(a).data("value")===e)return(0,s.default)(a).addClass(t.classes.active),i=!1,!1}),!1===i&&this.visibleBefore===t.visible||(this.visibleBefore=t.visible,s.default.each(a,function(e,i){0===e?(0,s.default)(i).replaceWith(n.opts.tpl.call(t)):(0,s.default)(i).remove()}),this.$items=t.$element.find("."+t.namespace+"-items"))}}),r.registerComponent("goTo",{defaults:{tpl:function(){return'<div class="'+this.namespace+'-goTo"><input type="text" class="'+this.namespace+'-input" /><button type="submit" class="'+this.namespace+'-submit">Go</button></div>'}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.goTo);this.opts=e},bindEvents:function(t){var e=this;e.$goTo=t.$element.find("."+t.namespace+"-goTo"),e.$input=e.$goTo.find("."+t.namespace+"-input"),e.$button=e.$goTo.find("."+t.namespace+"-submit"),e.$button.on("click",function(){var i=parseInt(e.$input.val(),10);i=i>0?i:t.currentPage,t.goTo(i)})},unbindEvents:function(){this.$button.off("click")}}),r.registerComponent("altLists",{defaults:{tpl:function(){var t="",e=this.totalPages,i=this.currentPage,s=this.calculate(i,e,this.visible),n=this,a=void 0,o=function(t,e){return"active"===e?'<li class="'+n.namespace+"-items "+n.classes.active+'" data-value="'+t+'"><a href="#">'+t+"</a></li>":"omit"===e?'<li class="'+n.namespace+"-items "+n.namespace+'_ellipsis" data-value="ellipsis"><a href="#">...</a></li>':'<li class="'+n.namespace+'-items" data-value="'+t+'"><a href="#">'+t+"</a></li>"};if(0===s.left){for(a=1;a<=i-1;a++)t+=o(a);t+=o(i,"active")}else{for(a=1;a<=2;a++)t+=o(a);for(t+=o(i,"omit"),a=i-this.visible+1;a<=i-1;a++)t+=o(a);t+=o(i,"active")}if(0===s.right)for(a=i+1;a<=e;a++)t+=o(a);else{for(a=i+1;a<=i+this.visible-1;a++)t+=o(a);for(t+=o(i,"omit"),a=e-1;a<=e;a++)t+=o(a)}return t}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.altLists);this.opts=e},bindEvents:function(t){var e=this;this.$items=t.$element.find("."+t.namespace+"-items"),t.$element.on("click",this.$items,function(e){var i=(0,s.default)(e.target).parent().data("value")||(0,s.default)(e.target).data("value");return void 0!==i&&("ellipsis"!==i&&(""!==i&&void t.goTo(i)))}),e.render(t),t.$element.on("asPaginator::change",function(){e.render(t)})},unbindEvents:function(t){t.$wrap.off("click",this.$items)},resize:function(t){this.render(t)},render:function(t){var e=this,i=this.$items.removeClass(t.classes.active);s.default.each(i,function(i,n){0===i?(0,s.default)(n).replaceWith(e.opts.tpl.call(t)):(0,s.default)(n).remove()}),this.$items=t.$element.find("."+t.namespace+"-items")}}),r.registerComponent("info",{defaults:{tpl:function(){return'<li class="'+this.namespace+'-info"><a href="javascript:void(0);"><span class="'+this.namespace+'-current"></span> / <span class="'+this.namespace+'-total"></span></a></li>'}},init:function(t){var e=s.default.extend({},this.defaults,t.options.components.info);this.opts=e},bindEvents:function(t){var e=t.$element.find("."+t.namespace+"-info"),i=e.find("."+t.namespace+"-current");e.find("."+t.namespace+"-total").text(t.totalPages),i.text(t.currentPage),t.$element.on("asPaginator::change",function(){i.text(t.currentPage)})}});var l={version:"0.3.3"},u=s.default.fn.asPaginator,c=function(t){for(var e=arguments.length,i=Array(e>1?e-1:0),n=1;n<e;n++)i[n-1]=arguments[n];if(!s.default.isNumeric(t)&&"string"==typeof t){var a=t;if(/^_/.test(a))return!1;if(!/^(get)/.test(a))return this.each(function(){var t=s.default.data(this,"asPaginator");t&&"function"==typeof t[a]&&t[a].apply(t,i)});var o=this.first().data("asPaginator");if(o&&"function"==typeof o[a])return o[a].apply(o,i)}return this.each(function(){(0,s.default)(this).data("asPaginator")||(0,s.default)(this).data("asPaginator",new(Function.prototype.bind.apply(r,[null].concat([this,t],i))))})};s.default.fn.asPaginator=c,s.default.asPaginator=s.default.extend({registerComponent:r.registerComponent,setDefaults:r.setDefaults,noConflict:function(){return s.default.fn.asPaginator=u,c}},l)});
//# sourceMappingURL=jquery-asPaginator.min.js.map

// tipsy, facebook style tooltips for jquery
// version 1.0.2
// (c) 2008-2010 jason frame [jason@onehackoranother.com]
// released under the MIT license

(function ($, window, undefined) {

    function maybeCall(thing, ctx) {
        return (typeof thing == 'function') ? (thing.call(ctx)) : thing;
    }

    function isElementInDOM(ele) {
        while (ele = ele.parentNode) {
            if (ele == document) return true;
        }
        return false;
    }

    // Returns true if it is a DOM element
    // http://stackoverflow.com/a/384380/999
    function isElement(o) {
        return (
            typeof HTMLElement === "object" ? o instanceof HTMLElement : //DOM2
                o && typeof o === "object" && o.nodeType === 1 && typeof o.nodeName === "string"
        );
    }

    var tipsyIDcounter = 0;

    function tipsyID() {
        return "tipsyuid" + (tipsyIDcounter++);
    }

    function Tipsy(element, options) {
        this.$element = $(element);
        this.options = options;
        this.enabled = true;
        this.fixTitle();
    }

    Tipsy.prototype = {
        show: function () {
            if (!isElementInDOM(this.$element[0])) {
                return;
            }

            if (isElement(this.$element) && !this.$element.is(':visible')) {
                return;
            }

            var title;
            if (this.enabled && (title = this.getTitle())) {
                var $tip = this.tip();

                $tip.find('.tipsy-inner' + this.options.theme)[this.options.html ? 'html' : 'text'](title);

                $tip[0].className = 'tipsy' + this.options.theme; // reset classname in case of dynamic gravity
                if (this.options.className) {
                    $tip.addClass(maybeCall(this.options.className, this.$element[0]));
                }

                $tip.remove().css({top: 0, left: 0, visibility: 'hidden', display: 'block'}).prependTo(document.body);

                var pos = $.extend({}, this.$element.offset());

                // If the element is contained in a SVG object, use getBBox
                if (this.$element.parents('svg').length > 0) {
                    pos = $.extend(pos, this.$element[0].getBBox());
                } else {
                    pos = $.extend(pos, {
                        width: this.$element[0].offsetWidth || 0,
                        height: this.$element[0].offsetHeight || 0
                    });
                }

                var actualWidth = $tip[0].offsetWidth,
                    actualHeight = $tip[0].offsetHeight,
                    gravity = maybeCall(this.options.gravity, this.$element[0]);

                var tp;
                switch (gravity.charAt(0)) {
                    case 'n':
                        tp = {
                            top: pos.top + pos.height + this.options.offset,
                            left: pos.left + pos.width / 2 - actualWidth / 2
                        };
                        break;
                    case 's':
                        tp = {
                            top: pos.top - actualHeight - this.options.offset,
                            left: pos.left + pos.width / 2 - actualWidth / 2
                        };
                        break;
                    case 'e':
                        tp = {
                            top: pos.top + pos.height / 2 - actualHeight / 2,
                            left: pos.left - actualWidth - this.options.offset
                        };
                        break;
                    case 'w':
                        tp = {
                            top: pos.top + pos.height / 2 - actualHeight / 2,
                            left: pos.left + pos.width + this.options.offset
                        };
                        break;
                    default:
                        break;
                }

                tp.left += this.options.offsetLeft;
                tp.top += this.options.offsetTop;

                if (gravity.length == 2) {
                    if (gravity.charAt(1) == 'w') {
                        tp.left = pos.left + pos.width / 2 - 15;
                    } else {
                        tp.left = pos.left + pos.width / 2 - actualWidth + 15;
                    }
                }

                $tip.css(tp).addClass('tipsy-' + gravity + this.options.theme);
                $tip.find('.tipsy-arrow' + this.options.theme)[0].className = 'tipsy-arrow' + this.options.theme + ' tipsy-arrow-' + gravity.charAt(0) + this.options.theme;

                if (this.options.fade) {
                    if (this.options.shadow)
                        $(".tipsy-inner").css({
                            'box-shadow': '0px 0px ' + this.options.shadowBlur + 'px ' + this.options.shadowSpread + 'px rgba(0, 0, 0, ' + this.options.shadowOpacity + ')',
                            '-webkit-box-shadow': '0px 0px ' + this.options.shadowBlur + 'px ' + this.options.shadowSpread + 'px rgba(0, 0, 0, ' + this.options.shadowOpacity + ')'
                        });
                    $tip.stop().css({
                        opacity: 0,
                        display: 'block',
                        visibility: 'visible'
                    }).animate({opacity: this.options.opacity}, this.options.fadeInTime);
                } else {
                    $tip.css({visibility: 'visible', opacity: this.options.opacity});
                }

                if (this.options.aria) {
                    var $tipID = tipsyID();
                    $tip.attr("id", $tipID);
                    this.$element.attr("aria-describedby", $tipID);
                }
            }
        },

        hide: function () {
            if (this.options.fade) {
                this.tip().stop().fadeOut(this.options.fadeOutTime, function () {
                    $(this).remove();
                });
            } else {
                this.tip().remove();
            }
            if (this.options.aria) {
                this.$element.removeAttr("aria-describedby");
            }
        },

        fixTitle: function () {
            var $e = this.$element,
                id = maybeCall(this.options.id, this.$element[0]);
            if ($e.prop('title') || typeof($e.prop('original-title')) != 'string') {
                $e.prop('original-title', $e.prop('title') || '').removeAttr('title');
                // add aria-describedby pointing to the tooltip's id
                $e.attr('aria-describedby', id);
                // if it doesn't already have a tabindex, force the trigger element into the tab cycle
                // to make it keyboard accessible with tabindex=0. this automatically makes elements
                // that are not normally keyboard accessible (div or span) that have been tipsy-fied
                // also operable with the keyboard.
                if ($e.attr('tabindex') === undefined) {
                    $e.attr('tabindex', 0);
                }
            }
        },

        getTitle: function () {
            var title, $e = this.$element, o = this.options;
            this.fixTitle();
            if (typeof o.title == 'string') {
                title = $e.prop(o.title == 'title' ? 'original-title' : o.title);
            } else if (typeof o.title == 'function') {
                title = o.title.call($e[0]);
            }
            title = ('' + title).replace(/(^\s*|\s*$)/, "");
            return title || o.fallback;
        },

        tip: function () {
            var id = maybeCall(this.options.id, this.$element[0]);

            if (!this.$tip) {
                // generate tooltip, with appropriate ARIA role and an 'id' (can be set in options),
                // so it can be targetted by aria-describedby in the trigger element
                this.$tip = $('<div class="tipsy' + this.options.theme + '" id="' + id + '" role="tooltip"></div>').html('<div class="tipsy-arrow' + this.options.theme + '"></div><div class="tipsy-inner' + this.options.theme + '"></div>').attr("role", "tooltip");
                this.$tip.data('tipsy-pointee', this.$element[0]);
            }
            return this.$tip;
        },

        validate: function () {
            if (!this.$element[0].parentNode) {
                this.hide();
                this.$element = null;
                this.options = null;
            }
        },

        enable: function () {
            this.enabled = true;
        },
        disable: function () {
            this.enabled = false;
        },
        toggleEnabled: function () {
            this.enabled = !this.enabled;
        }
    };

    $.fn.tipsy = function (options) {

        $.fn.tipsy.enable();

        if (options === true) {
            return this.data('tipsy');
        } else if (typeof options == 'string') {
            var tipsy = this.data('tipsy');
            if (tipsy) tipsy[options]();
            return this;
        }

        options = $.extend({}, $.fn.tipsy.defaults, options);

        // Establish theme
        options.theme = (options.theme && options.theme !== '') ? '-' + options.theme : '';

        function get(ele) {
            var tipsy = $.data(ele, 'tipsy');
            if (!tipsy) {
                tipsy = new Tipsy(ele, $.fn.tipsy.elementOptions(ele, options));
                $.data(ele, 'tipsy', tipsy);
            }
            return tipsy;
        }

        function enter() {
            if ($.fn.tipsy.enabled !== true) {
                return;
            }
            var tipsy = get(this);
            tipsy.hoverState = 'in';
            if (options.delayIn === 0) {
                tipsy.show();
            } else {
                tipsy.fixTitle();
                setTimeout(function () {
                    if (tipsy.hoverState == 'in' && isElementInDOM(tipsy.$element)) {
                        tipsy.show();
                    }
                }, options.delayIn);
            }
        }

        function leave() {
            var tipsy = get(this);
            tipsy.hoverState = 'out';
            if (options.delayOut === 0) {
                tipsy.hide();
            } else {
                setTimeout(function () {
                    if (tipsy.hoverState == 'out' || !tipsy.$element || !tipsy.$element.is(':visible')) tipsy.hide();
                }, options.delayOut);
            }
        }

        if (!options.live) this.each(function () {
            get(this);
        });

        if (options.trigger != 'manual') {
            // one of the biggest changes from 1.0.0a: by default, bind to BOTH mouseenter/mouseleave AND focus/blur
            // this ensures out-of-the-box keyboard accessibility, showing tooltips when users TAB to a (focusable) element
            // sites that still use 'hover' will also get this new interactive behavior automatically, only those who
            // explicitly set 'focus' will only get focus/blur (for forms, for instance)

            if (options.live && options.live !== true) {
                if (options.trigger != 'focus') {
                    $(this).on('mouseenter', options.live, enter);
                    $(this).on('mouseleave', options.live, leave);
                }
                if (options.trigger != 'blur') {
                    $(this).on('focus', options.live, enter);
                    $(this).on('blur', options.live, leave);
                }
            } else {
                if (options.live && !$.live) {
                    //live === true and using jQuery >= 1.9
                    throw "Since jQuery 1.9, pass selector as live argument. eg. $(document).tipsy({live: 'a.live'});";
                }
                var binder = options.live ? 'live' : 'bind';
                if (options.trigger != 'focus') {
                    this[binder]('mouseenter', enter)[binder]('mouseleave', leave);
                }
                if (options.trigger != 'blur') {
                    this[binder]('focus', enter)[binder]('blur', leave);
                }
            }
        }

        return this;

    };

    $.fn.tipsy.defaults = {
        aria: false,
        className: null,
        id: 'tipsy',
        delayIn: 0,
        delayOut: 0,
        fade: false,
        fadeInTime: 400,
        fadeOutTime: 400,
        shadow: false,
        shadowBlur: 8,
        shadowOpacity: 1,
        shadowSpread: 0,
        fallback: '',
        gravity: 'n',
        html: false,
        live: false,
        offset: 0,
        offsetLeft: 0,
        offsetTop: 0,
        opacity: 0.8,
        title: 'title',
        trigger: 'interactive',
        theme: ''
    };

    $.fn.tipsy.revalidate = function () {
        $('.tipsy').each(function () {
            var pointee = $.data(this, 'tipsy-pointee');
            if (!pointee || !isElementInDOM(pointee)) {
                $(this).remove();
            }
        });
    };

    $.fn.tipsy.enable = function () {
        $.fn.tipsy.enabled = true;
    };

    $.fn.tipsy.disable = function () {
        $.fn.tipsy.enabled = false;
    };

    // Overwrite this method to provide options on a per-element basis.
    // For example, you could store the gravity in a 'tipsy-gravity' attribute:
    // return $.extend({}, options, {gravity: $(ele).prop('tipsy-gravity') || 'n' });
    // (remember - do not modify 'options' in place!)
    $.fn.tipsy.elementOptions = function (ele, options) {
        return $.metadata ? $.extend({}, options, $(ele).metadata()) : options;
    };

    $.fn.tipsy.autoNS = function () {
        return $(this).offset().top > ($(document).scrollTop() + $(window).height() / 2) ? 's' : 'n';
    };

    $.fn.tipsy.autoWE = function () {
        return $(this).offset().left > ($(document).scrollLeft() + $(window).width() / 2) ? 'e' : 'w';
    };

    $.fn.tipsy.autoNWNE = function () {
        return $(this).offset().left > ($(document).scrollLeft() + $(window).width() / 2) ? 'ne' : 'nw';
    };

    $.fn.tipsy.autoSWSE = function () {
        return $(this).offset().left > ($(document).scrollLeft() + $(window).width() / 2) ? 'se' : 'sw';
    };

    /**
     * yields a closure of the supplied parameters, producing a function that takes
     * no arguments and is suitable for use as an autogravity function like so:
     *
     * @param marginNorth (int) - distance from the viewable region top edge that an
     *        element should be before setting its tooltip's gravity to be away
     *        from that edge.
     * @param marginEast (int) - distance from the viewable region right edge that an
     *        element should be before setting its tooltip's gravity to be away
     *        from that edge.
     * @param prefer (string, e.g. 'n', 'sw', 'w') - the direction to prefer
     *        if there are no viewable region edges effecting the tooltip's
     *        gravity. It will try to vary from this minimally, for example,
     *        if 'sw' is preferred and an element is near the right viewable
     *        region edge, but not the top edge, it will set the gravity for
     *        that element's tooltip to be 'se', preserving the southern
     *        component.
     */
    $.fn.tipsy.autoBounds = function (marginNorth, marginEast, prefer) {
        return function () {
            var dir = {ns: prefer[0], ew: (prefer.length > 1 ? prefer[1] : false)},
                boundTop = $(document).scrollTop() + marginNorth,
                boundLeft = $(document).scrollLeft() + marginEast,
                $this = $(this);

            if ($this.offset().top < boundTop) dir.ns = 'n';
            if ($this.offset().left < boundLeft) dir.ew = 'w';
            if ($(window).width() + $(document).scrollLeft() - $this.offset().left < marginEast) dir.ew = 'e';
            if ($(window).height() + $(document).scrollTop() - $this.offset().top < marginNorth) dir.ns = 's';

            return dir.ns + (dir.ew ? dir.ew : '');
        };
    };

    /**
     * Improved version of autoBounds for automatic placement of chunky tips
     * The original autoBounds failed in two regards: 1. it would never return a 'w' or 'e', gravity even if they
     * were preferred and/or optimal, 2. it only respected the margin between the left hand side of an element and
     * left hand side of the viewport, and the top of an element and the top of the viewport. This version checks
     * to see if the bottom of an element is too close to the bottom of the screen, similarly for the right hand side
     */
    $.fn.tipsy.autoBounds2 = function (margin, prefer) {
        return function () {
            var dir = {},
                boundTop = $(document).scrollTop() + margin,
                boundLeft = $(document).scrollLeft() + margin,
                $this = $(this);

            // bi-directional string (ne, se, sw, etc...)
            if (prefer.length > 1) {
                dir.ns = prefer[0];
                dir.ew = prefer[1];
            } else {
                // single direction string (e, w, n or s)
                if (prefer[0] == 'e' || prefer[0] == 'w') {
                    dir.ew = prefer[0];
                } else {
                    dir.ns = prefer[0];
                }
            }

            if ($this.offset().top < boundTop) dir.ns = 'n';
            if ($this.offset().left < boundLeft) dir.ew = 'w';
            if ($(window).width() + $(document).scrollLeft() - ($this.offset().left + $this.width()) < margin) dir.ew = 'e';
            if ($(window).height() + $(document).scrollTop() - ($this.offset().top + $this.height()) < margin) dir.ns = 's';

            if (dir.ns) {
                return dir.ns + (dir.ew ? dir.ew : '');
            }
            return dir.ew;
        }
    };

})(jQuery, window);
let layoutHandler;

(function($) {
    'use strict';
    let LayoutHandler = function() {
        let self = this;
        this.hideSpeed = 200;
        this.showSpeed = 200;
        this.isDrawn = false;

        var tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        var firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        var player;


        this.ready = function() {
            this.handleDOM();
            this.handleEvents();
            this.boot();
        };

        this.handleDOM = function() {
            this.root = $('html, body');
            this.toggleMenu = $('.toggle-menu');
            this.menu = $('.menu');
            this.menuActions = $('.actions-content').find('.actions');
            this.search = this.menuActions.find('.search');
            this.openSearch = this.search.find('.imgs');
            this.closeSearch = this.search.find('.close-search');
            this.menuContent = this.menu.find('.menu-content');
            this.hasDropdown = this.menuContent.find('.has-dropdown');
            this.topNavbar = $('.top-navbar');
            this.toogleDropdown = this.topNavbar.find('.toggle-dropdown');
            this.secondMenu = this.menuContent.find('.second-menu');
            this.secondMenuToggle = this.secondMenu.find('button');
            this.subMenu = this.menu.find('.sub-menu');
            this.infoLinks = $('.info-links');
            this.scrollTop = $('.scroll-top');
            this.tabLinks = $('#tabLinks');
            this.tabsLinkItem = this.tabLinks.find('a');
            this.typeFile = $('.form-content').find('.typeFile-wrapper');

            this.ticheteCadouPage = $('.cdm-content');
            this.offersWrapper = this.ticheteCadouPage.find('.all-offers').find('.view-content').first();

            this.spc = $('.region-serviciipentrucomercianti');

            this.tableOfContents = $('.table-of-contents');
            this.goTo = this.tableOfContents.find('li');

            this.specialOffersBar = $('.special-offers-bar');
            this.allOffers = this.specialOffersBar.find('.all-offers');
            this.indicator = this.specialOffersBar.find('.indicator');

            this.videoYoutube = $('.video-youtube');

            this.relatedArticles = $('.related-articles');
            this.relatedArticlesCarousel = this.relatedArticles.find('.view-content');

            this.documentPage = $('.document');
            this.faqItems = this.documentPage.find('.accordion');
            this.faqItem = this.documentPage.find('.accordion li');
        };

        this.handleEvents = function() {

            if (this.documentPage.length !== 0) {
                // Hide all FAQ answers
                this.faqItem.removeClass('expand');
                this.faqItems.find('p').hide();

                // Open first FAQ answer
                this.faqItem.first().addClass('expand');
                this.faqItem.first().find('p').show();

                // Show answer of clicked FAQ item
                this.faqItem.on('click', function (e) {
                    e.preventDefault();
                    var faqElm = $(this);
                    var faqElmAnswer = faqElm.find('p');
                    self.faqItem.removeClass('expand');
                    self.faqItems.find('p').slideUp();
                    if (faqElmAnswer.is(':visible')) {
                        faqElm.removeClass('expand');
                        faqElmAnswer.slideUp();
                    } else {
                        faqElm.addClass('expand');
                        faqElmAnswer.slideDown();
                    }
                });
            }

            if (this.specialOffersBar.length != 0) {
                this.allOffers.slick({
                    infinite: true,
                    dots: false,
                    speed: 500,
                    arrows: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    adaptiveHeight: true,
                    mobileFirst: true,
                    responsive: [
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });
                this.indicator.on('click tap', function () {
                    self.specialOffersBar.toggleClass('active');
                });
            }

            if (this.goTo.length != 0 && this.tableOfContents.length != 0) {
                this.goTo.on('click tap', function (e) {
                    e.preventDefault();
                    var target = '#' + $(this).attr('data-chapter');
                    self.root.animate({
                        scrollTop: $(target).offset().top - 25
                    }, 1000);
                })
            }

            if (this.spc.length) {
               var fullUrl = $(location).attr('href');
               var sectionId = fullUrl.split('#')[1];
               var elt =  $('#' + sectionId);

                if (sectionId !== "undefined" && elt.length != 0) {

                   $('html, body').animate({
                       scrollTop:  elt.offset().top - 50
                   }, 2000);
               }
            }

            if (this.ticheteCadouPage.length != 0) {
                this.offersWrapper.slick({
                    infinite: true,
                    dots: false,
                    speed: 500,
                    arrows: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    adaptiveHeight: true,
                    mobileFirst: true,
                    responsive: [
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 992,
                            settings: {
                                adaptiveHeight: false,
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });
            }


            self.toggleMenu.on('click', function() {
                self.menu.toggleClass('is-active');
                self.toogleDropdown.toggleClass('cd-active');
            });

            self.openSearch.on('click', function() {
                var searchContent = $(this).siblings('.search-content');
                searchContent.appendTo('.menu-header');
                searchContent.fadeIn(200);
                $('body').addClass('overlay-white');
            });

            self.closeSearch.on('click', function() {
                var searchContent = $(this).parents('.search-content');
                searchContent.fadeOut(200);
                $(this).siblings('form').find('input').val('');
                $('body').removeClass('overlay-white');
                setTimeout(function() {
                    searchContent.appendTo(self.search);
                }, 200);
            });

            self.hasDropdown.find('.link').first().on('click', function(e) {
                e.preventDefault();
            });
            $(document).on('mouseenter.bs.tab.data-api', '.dropdown-tabs [data-toggle="tab"], .dropdown-tabs [data-hover="tab"]', function () {
                /**
                 * Check if the target item has class "disabled"
                 * true -> return early (do nothing)
                 * false -> enable tab
                  */
                if ($(this).hasClass('disabled')) {
                    return false;
                } else {
                    $(this).tab('show');
                }
            });

            self.hasDropdown.hover(
                function () {
                    var li = $(this);
                    var oldLi = $(".has-dropdown.expand").first();
                    var menuIndex = li.attr('data-menu-index');
                    if (oldLi.length > 0 && oldLi != li) {
                        var oldMenuIndex = oldLi.attr('data-menu-index');
                        oldLi.removeClass('expand');
                        self.subMenu.find("[data-menu-child-index='" + oldMenuIndex + "']").slideUp(self.hideSpeed);

                    }
                    li.addClass('expand');
                    self.subMenu.find("[data-menu-child-index='" + menuIndex + "']").slideDown(self.showSpeed);
                    var menuItemIndex = self.subMenu.find("[data-menu-child-index='" + menuIndex + "']");
                    // add "disabled" class to the second tab trigger
                    menuItemIndex.find('.dropdown-tabs li').last().find('a').addClass('disabled');

                    setTimeout(function () {
                        // add "disabled" class from child that have "disabled" class
                        menuItemIndex.find('.dropdown-tabs').find('.disabled').removeClass('disabled')
                    }, 3000)
                },
                function () {
                    // var li = $(this);
                    // var menuIndex = li.attr('data-menu-index');
                    // li.removeClass('expand');
                    // self.subMenu.find("[data-menu-child-index='"+menuIndex+"']").slideUp(self.hideSpeed);
                }
            );

            self.hasDropdown.on('mouseenter', function() {
                var li = $(this);
                var menuIndex = li.attr('data-menu-index');
                self.menu.addClass('is-active');
                li.addClass('expand');
                self.subMenu.find('[data-menu-child-index=\'' + menuIndex + '\']').slideDown(self.showSpeed);
            });

            $('body').on('mouseleave', '.menu.is-active', function() {
                var li = $('.has-dropdown.expand').first();
                var menuIndex = li.attr('data-menu-index');
                li.removeClass('expand');
                self.subMenu.find('[data-menu-child-index=\'' + menuIndex + '\']').slideUp(self.hideSpeed);
                self.menu.removeClass('is-active');
            });

            $('.custom-margin').hover(function() {
                self.menu.removeClass('is-active');
                // $(this).siblings('.has-dropdown').removeClass('expand');
            });

            self.toogleDropdown.on('click', function(e) {
                e.preventDefault();
                $(this).siblings('.custom-dropdown-menu').fadeToggle(200);
            });

            self.secondMenuToggle.on('click', function() {
                // $(this).siblings('.second-menu-content').fadeToggle(200);
            });

            setTimeout(function() {
                var menuWidth = self.menuContent.find('ul').first().width();

                self.subMenu.find('.dropdown-content').css({
                    'min-width': menuWidth,
                });
            }, 100);

            if (self.infoLinks) {
                self.infoLinks.mCustomScrollbar({
                    axis: 'x',
                    theme: 'dark-thin',
                    autoExpandScrollbar: true,
                    advanced: {autoExpandHorizontalScroll: true},
                });
            }

            if (self.scrollTop) {
                // handle the back to top button
                $(window).scroll(function() {
                    if ($(this).scrollTop() > 100) {
                        self.scrollTop.fadeIn();
                    } else {
                        self.scrollTop.fadeOut();
                    }
                });

                self.scrollTop.on('click', function() {
                    self.root.animate({scrollTop: 0}, 800);
                    return false;
                });
            }

            // change text from Dropdown
            if ($('body').hasClass('page-spendeo')) {
                // Cont Spendeo
                let toggleDropdown = $('.top-navbar').find('.toggle-dropdown');
                toggleDropdown.find('span').text('Cont Spendeo').css({
                    'text-transform': 'uppercase',
                });
            }

            self.tabsLinkItem.each(function() {
                let a = $(this);
                a.on('click', function(e) {
                    e.preventDefault();
                    let dataTarget = a.attr('aria-controls');
                    let dataTargetContent = $('#' + dataTarget);
                    a.parents('li').siblings('li').removeClass('active');
                    a.parents('li').addClass('active');
                    dataTargetContent.siblings('.tab-pane').removeClass('active in');
                    dataTargetContent.addClass('active in');
                });
            });

            // console.log(self.typeFile.find('.webform-file-button'));
            // input type file
            if (self.typeFile.length > 0 && self.typeFile.find('.webform-file-button').length == 0) {

                let inputParent = '<div class=\'remove-file-wrapper\'></div>';
                let fileUploadElement = self.typeFile.find('.file-upload-element');
                let submitBt = fileUploadElement.find('input[type="submit"]');
                submitBt.val('');
                fileUploadElement.find('.webform-file-button').text('');
                fileUploadElement.append(inputParent);
                submitBt.appendTo($('.remove-file-wrapper'));
            }

            $(document).on("scroll tap click", function() {
                if (!self.isDrawn && self.videoYoutube.length !== 0) {
                    self.isDrawn = true;
                    var videoId = self.videoYoutube.data('video-id');
                    console.log(videoId);
                    setTimeout(function () {
                        self.onYouTubeIframeAPIReady(videoId);
                    }, 1000)
                }
            });

            if (this.relatedArticles.length !== 0) {
                this.relatedArticlesCarousel.slick({
                    infinite: true,
                    dots: false,
                    speed: 500,
                    arrows: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    adaptiveHeight: true,
                    mobileFirst: true,
                    responsive: [
                        {
                            breakpoint: 575,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 991,
                            settings: {
                                slidesToShow: 5,
                                slidesToScroll: 1
                            }
                        }
                    ]
                })
            }


        };

        // Youtube video player init
        this.onYouTubeIframeAPIReady = function (vId) {
            console.log(vId);
            player = new YT.Player('player', {
                width: '100%',
                height: 'auto',
                videoId: vId,
                playerVars: {'autoplay': 1, rel: 0},
                events: {
                    'onReady': onPlayerReady
                }
            });
        };

        // Autoplay video function
        function onPlayerReady(event) {
            event.target.playVideo();
        }

        this.boot = function() {
            if (window.location.hash) {
                $('a[href="' + window.location.hash + '"]').trigger('click');
            }
        };
    };

    layoutHandler = new LayoutHandler();

    $(document).ready(function() {
        layoutHandler.ready();
    });
})(jQuery);

var legalPageDocumentsHandler;

var documentCategories = [
  {
    name: "Prelucrarea datelor cu caracter personal",
    id: "4043",
    parent: ""
  },
  {
    name: "Politici și proceduri",
    id: "4044",
    parent: ""
  },
  {
    name: "Regulamente campanii de marketing",
    id: "4045",
    parent: ""
  },
  {
    name: "Documente contractuale",
    id: "4046",
    parent: ""
  },
  {
    name: "Legislație",
    id: "4047",
    parent: ""
  },
  {
    name: "Politici",
    id: "4048",
    parent: "4043"
  },
  {
    name: "Exercitare drepturi GDPR",
    id: "4049",
    parent: "4043"
  },
  {
    name: "Informari utile privind prelucrarea datelor cu caracter personal",
    id: "4050",
    parent: "4043"
  },
  {
    name: "Politici",
    id: "4051",
    parent: "4044"
  },
  {
    name: "Proceduri",
    id: "4052",
    parent: "4044"
  },
  {
    name: "Programe de recomandari clienti si comercianti",
    id: "4053",
    parent: "4045"
  },
  {
    name: "Campanii active",
    id: "4054",
    parent: "4045"
  },
  {
    name: "Campanii inactive",
    id: "4055",
    parent: "4045"
  },
  {
    name: "Termeni si conditii utilizare plaforme Edenred",
    id: "4056",
    parent: "4046"
  },
  {
    name: "Angajatori",
    id: "4057",
    parent: "4046"
  },
  {
    name: "Fise specimen produse Edenred",
    id: "4058",
    parent: "4057"
  },
  {
    name: "Informatii conturi bancare",
    id: "4059",
    parent: "4057"
  },
  {
    name: "Comercianti",
    id: "4060",
    parent: "4046"
  },
  {
    name: "Beneficiari produse Edenred",
    id: "4061",
    parent: "4046"
  },
  {
    name: "Tichete de masa",
    id: "4062",
    parent: "4047"
  },
  {
    name: "Tichete cadou",
    id: "4063",
    parent: "4047"
  },
  {
    name: "Tichete culturale",
    id: "4064",
    parent: "4047"
  },
  {
    name: "Tichete de cresa",
    id: "4065",
    parent: "4047"
  },
  {
    name: "Vouchere de vacanta",
    id: "4066",
    parent: "4047"
  },
  {
    name: "Tichete sociale pentru gradinita",
    id: "4067",
    parent: "4047"
  },
  {
    name: "Tichete sociale pentru mese calde",
    id: "4068",
    parent: "4047"
  },
  {
    name: "Tichete sociale pentru sprijin educational",
    id: "4069",
    parent: "4047"
  },
  {
    name: "Tichete de masa vaccinare",
    id: "4070",
    parent: "4047"
  },
  {
    name: "Tichete de masa donatori de sange",
    id: "4071",
    parent: "4047"
  }
];

var response = [
  {
    filename: "Document de test",
    id: "43759",
    filepath: "/sites/default/files/2021-12/sample.pdf",
    size: "12.52 kb",
    link: "",
    field_categorie_legal: "4053"
  },
  {
    filename: "Pagina legal de test",
    id: "43760",
    filepath: "",
    size: "",
    link: "https://www.google.ro",
    field_categorie_legal: "4048"
  }
];

(function ($) {
  "use strict";
  var LegalPageDocumentsHandler = function () {
    var self = this;

    this.appStructure = [];
    this.appRoutes = {};
    this.currentRoute = '';

    this.liTpl = '<li><a href="#{url}" class="{cls}" data-category-id="{categoryId}">{name}</a>{children}</li>';
    this.docTpl = '<div class="docs__item {cls}"><div class="filename" data-filename="{filename}"><p>{filename}</p></div><p class="size">{size}</p><div class="action"><a href="{link}" target="_blank">{actionText}</a></div></div>';
    this.listTypeText = 'listă';
    this.gridTypeText = 'grid';

    this.documentsEndpoint = '';
    this.categoriesEndpoint = '';

    this.ready = function () {
      this.moveLegalSectionWrapper();
      this.drawMenu();
      this.handleDOM();
      this.handlePageLoad();
      this.handleEvents();
    };

    this.handleDOM = function () {
      this.legalPage = $('.lp-legal');
      this.sidebar = this.legalPage.find('.documents__sidebar');
      this.menuListWrapper = this.sidebar.find('.menu-list');
      this.menu = this.menuListWrapper.find('ul').first();
      this.menuParents = this.menu.find('.parent');
      this.menuChildren = this.menu.find('.child');
      this.documentsList = this.legalPage.find('.documents__list');
      this.layoutView = this.legalPage.find('input[name="layoutView"]');
      this.layoutViewText = this.documentsList.find('.type');
      this.docsWrapper = this.legalPage.find('.docs');
      this.categoryTitle = this.legalPage.find('.category');
      this.breadcrumb = this.legalPage.find('.breadcrumb');
      this.documentNameInput = $('#documentName');
      this.legalPageSearchForm = $('#legalPageSearchForm');
      this.noResults = $('.no-results');
    };

    this.handleEvents = function () {



      this.menuParents.on('click tap', function (e) {
        e.preventDefault();
        var currentElt = $(this);
        self.handleElementState(currentElt);
      });
      
      this.layoutView.on('change', function (e) {
        var value = $(this).val();
        self.docsWrapper.removeClass('docs--grid-view docs--list-view');

        if (value === 'list') {
          self.layoutViewText.text(self.listTypeText);
          self.docsWrapper.addClass('docs--list-view')
        } else {
          self.layoutViewText.text(self.gridTypeText);
          self.docsWrapper.addClass('docs--grid-view')
        }
      });

      $(window).on('hashchange', function () {
        var path = location.hash.replace('#', '');
        self.routeChange(path);
      });

      this.documentNameInput.on('keyup', function (e) {
        var docs = self.docsWrapper.find('.docs__item');
        var keyword = $(this).val();
        var searchedDocs = $('*[data-filename]');

        docs.addClass('d-none');

        $(searchedDocs).each(function (index, item) {
          var parent = $(item).parents('.docs__item');
          var string = $(item).attr('data-filename');

          var normalizedStr = self.normalizeString(string.toLocaleLowerCase());
          var normalizedKeyword = self.normalizeString(keyword.toLocaleLowerCase());


          if (normalizedStr.replace(/[^\w]/g, '').indexOf(normalizedKeyword.replace(/[^\w]/g, '')) !== -1) {
            parent.removeClass('d-none').addClass('d-flex');
          } else {
            parent.removeClass('d-flex').addClass('d-none');
          }

          if (self.docsWrapper.find('.d-none').length === self.docsWrapper.find('.docs__item').length) {
            self.noResults.removeClass('d-none');
          } else {
            self.noResults.addClass('d-none');
          }
        });

      });

      this.legalPageSearchForm.on('submit', function (e) {
        e.preventDefault();
      })

    };

    this.moveLegalSectionWrapper = function () {
      var documentsWrapperFrom = $('.documents-wrapper');
      var documentsInner = documentsWrapperFrom.find('.documents-inner');
      var documentsWrapperTo = $('.documents');

      documentsInner.appendTo(documentsWrapperTo);
    };

    this.normalizeString = function (str) {
      return str.replace("ă", "a").replace("â", "a").replace("î", "i").replace("ș", "s").replace("ț", "t");
    };

    this.handlePageLoad = function () {
      var path = location.hash.replace('#', '');
      this.routeChange(path);
    };

    this.routeChange = function (route) {
      this.documentNameInput.val('');

      if (route && this.appRoutes[route]) {
        this.currentRoute = this.appRoutes[route];
      } else if(route && !this.appRoutes[route]) {
        window.location.hash = '';
      } else {
        this.currentRoute = this.appRoutes[Object.keys(this.appRoutes)[0]]; // first key
      }

      if (this.currentRoute) {
        this.drawTitleAndBreadcrumbs();

        // console.log(this.currentRoute);
        // do ajax call to documentsEndpoint
        // drawDocuments

        var legalTargetId = this.currentRoute.id;
        this.noResults.addClass('d-none');
        this.docsWrapper.html('<p class="m-0 w-100 text-center">Loading...</p>');

        var documents = this.parseDocumentsData(response);

        this.drawDocuments(documents);
      }
    };

    this.handleElementState = function (elt) {
      var siblings = elt.parents('li').first().siblings().find('a');
      siblings.removeClass('active');
      elt.toggleClass('active');
    };

    this.drawTitleAndBreadcrumbs = function () {
      this.categoryTitle.html('');
      this.breadcrumb.html('');

      var breadcrumbs = this.currentRoute.breadcrumbs;

      $('*[data-category-id]').removeClass('active');
      breadcrumbs.forEach(function (item) {
        $('[data-category-id='+item.id+']').addClass('active');
      });

      var title = breadcrumbs[0].name;
      var breadcrumbsData = breadcrumbs.slice(1);

      this.categoryTitle.text(title);
      breadcrumbsData.forEach(function (item) {
        var li = $('<li>');
        li.text(item.name);
        li.appendTo(self.breadcrumb);
      })
    };

    this.parseDocumentsData = function (documents) {
      var data = [];
      documents.forEach(function (doc) {
        var type = doc.filepath ? 'PDF' : 'HTML';
        var link = doc.filepath ? doc.filepath : doc.link;
        data.push({
          id: doc.id,
          filename: doc.filename,
          size: doc.size,
          link: link,
          type: type
        })
      });

      return data;
    };

    this.drawDocuments = function (data) {
      this.docsWrapper.html('');
      var documentTpl = this.docTpl;
      data.forEach(function (item) {
        var docFilename = item.filename;
        var docLink = item.link;
        var docSize = item.size ? item.size : '';
        var docClass = item.type === 'HTML' ? 'docs__item--html' : 'docs__item--pdf';
        var docActionText = item.type === 'HTML' ? 'Click aici' : 'Vizualizează';
        var doc = documentTpl
          .replace(/\{filename}/g, docFilename)
          .replace('{link}', docLink)
          .replace('{size}', docSize)
          .replace('{cls}', docClass)
          .replace('{actionText}', docActionText);

        $(doc).appendTo(self.docsWrapper);
      });
    };

    this.drawMenu = function () {
      var menuList = $('.menu-list');

      var parseStructureRecursively = function (data) {
        var tpl = self.liTpl;
        var elts = '';

        data.forEach(function (item) {
          var elt = tpl
            .replace('{url}', item.url)
            .replace('{categoryId}', item.id)
            .replace('{name}', item.name);

          if (item.children.length > 0) {
            var childElts = parseStructureRecursively(item.children);
            elt = elt.replace('{children}', childElts).replace('{cls}', 'parent');
          } else {
            elt = elt.replace('{children}', '').replace('{cls}', 'child');
          }

          elts += elt;
        });

        return "<ul>"+elts+"</ul>";
      };

      var menu = parseStructureRecursively(this.appStructure);
      $(menu).appendTo(menuList);
    };

    this.generateSlug = function (str) {

      str = str.toLowerCase();

      // remove accents, swap ñ for n, etc
      var from = "ăàáäâèéëêìíïîòóöôùúüûñçșț·/_,:;";
      var to   = "aaaaaeeeeiiiioooouuuuncst------";
      for (var i=0, l=from.length ; i<l ; i++) {
        str = str.replace(new RegExp(from.charAt(i), 'g'), to.charAt(i));
      }
      str = str.replace(/^\s+|\s+$/g, ''); // trim

      str = str.replace(/[^a-z0-9 -]/g, '') // remove invalid chars
        .replace(/\s+/g, '-') // collapse whitespace and replace by -
        .replace(/-+/g, '-'); // collapse dashes

      return str;
    };

    this.parseDocumentCategories = function () {
      // do ajax call

      var parseDataRecursively = function (data, parentId, parentUrl, breadcrumbs) {
        var parsedData = [];

        data.forEach(function (category) {
          if (category.parent === parentId) {

            var breadcrumb = {
              name: category.name,
              id: category.id
            };
            var newBreadcrumbs = $.merge($.merge([], breadcrumbs), [breadcrumb]);
            var slug = self.generateSlug(category.name);
            var currentUrl = parentUrl + "/" + slug;
            var children = parseDataRecursively(data, category.id, currentUrl, newBreadcrumbs);

            var item = {
              name: category.name,
              url: currentUrl,
              id: category.id,
              children: children,
              breadcrumbs: newBreadcrumbs
            };

            if (children.length === 0) {
              self.appRoutes[currentUrl] = item;
            }

            parsedData.push(item);
          }
        });

        return parsedData;
      };

      documentCategories.forEach(function (category) {

        var breadcrumb = {
          name: category.name,
          id: category.id
        };
        if (!category.parent) {
          var slug = self.generateSlug(category.name);
          self.appStructure.push({
            name: category.name,
            url: slug,
            id: category.id,
            children: parseDataRecursively(documentCategories, category.id, slug, [breadcrumb]),
            breadcrumbs: [breadcrumb]
          });
        }
      });
    };

    // executed at construct
    this.parseDocumentCategories();
  };

  legalPageDocumentsHandler = new LegalPageDocumentsHandler();

  $(document).ready(function () {
    legalPageDocumentsHandler.ready();
  });
})(jQuery);

/*!
 * Lightbox v2.9.0
 * by Lokesh Dhakar
 *
 * More info:
 * http://lokeshdhakar.com/projects/lightbox2/
 *
 * Copyright 2007, 2015 Lokesh Dhakar
 * Released under the MIT license
 * https://github.com/lokesh/lightbox2/blob/master/LICENSE
 */

// Uses Node, AMD or browser globals to create a module.
(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        // AMD. Register as an anonymous module.
        define(['jquery'], factory);
    } else if (typeof exports === 'object') {
        // Node. Does not work with strict CommonJS, but
        // only CommonJS-like environments that support module.exports,
        // like Node.
        module.exports = factory(require('jquery'));
    } else {
        // Browser globals (root is window)
        root.lightbox = factory(root.jQuery);
    }
}(this, function ($) {

    function Lightbox(options) {
        this.album = [];
        this.currentImageIndex = void 0;
        this.init();

        // options
        this.options = $.extend({}, this.constructor.defaults);
        this.option(options);
    }

    // Descriptions of all options available on the demo site:
    // http://lokeshdhakar.com/projects/lightbox2/index.html#options
    Lightbox.defaults = {
        albumLabel: 'Image %1 of %2',
        alwaysShowNavOnTouchDevices: false,
        fadeDuration: 600,
        fitImagesInViewport: true,
        imageFadeDuration: 600,
        // maxWidth: 800,
        // maxHeight: 600,
        positionFromTop: 50,
        resizeDuration: 700,
        showImageNumberLabel: true,
        wrapAround: false,
        disableScrolling: false,
        /*
         Sanitize Title
         If the caption data is trusted, for example you are hardcoding it in, then leave this to false.
         This will free you to add html tags, such as links, in the caption.

         If the caption data is user submitted or from some other untrusted source, then set this to true
         to prevent xss and other injection attacks.
         */
        sanitizeTitle: false
    };

    Lightbox.prototype.option = function (options) {
        $.extend(this.options, options);
    };

    Lightbox.prototype.imageCountLabel = function (currentImageNum, totalImages) {
        return this.options.albumLabel.replace(/%1/g, currentImageNum).replace(/%2/g, totalImages);
    };

    Lightbox.prototype.init = function () {
        var self = this;
        // Both enable and build methods require the body tag to be in the DOM.
        $(document).ready(function () {
            self.enable();
            self.build();
        });
    };

    // Loop through anchors and areamaps looking for either data-lightbox attributes or rel attributes
    // that contain 'lightbox'. When these are clicked, start lightbox.
    Lightbox.prototype.enable = function () {
        var self = this;
        $('body').on('click', 'a[rel^=lightbox], area[rel^=lightbox], a[data-lightbox], area[data-lightbox]', function (event) {
            self.start($(event.currentTarget));
            return false;
        });
    };

    // Build html for the lightbox and the overlay.
    // Attach event handlers to the new DOM elements. click click click
    Lightbox.prototype.build = function () {
        var self = this;
        $('<div id="lightboxOverlay" class="lightboxOverlay"></div><div id="lightbox" class="lightbox"><div class="lb-outerContainer"><div class="lb-container"><img class="lb-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" /><div class="lb-nav"><a class="lb-prev" href="" ></a><a class="lb-next" href="" ></a></div><div class="lb-loader"><a class="lb-cancel"></a></div></div></div><div class="lb-dataContainer"><div class="lb-data"><div class="lb-details"><span class="lb-caption"></span><span class="lb-number"></span></div><div class="lb-closeContainer"><a class="lb-close"></a></div></div></div></div>').appendTo($('body'));

        // Cache jQuery objects
        this.$lightbox = $('#lightbox');
        this.$overlay = $('#lightboxOverlay');
        this.$outerContainer = this.$lightbox.find('.lb-outerContainer');
        this.$container = this.$lightbox.find('.lb-container');
        this.$image = this.$lightbox.find('.lb-image');
        this.$nav = this.$lightbox.find('.lb-nav');

        // Store css values for future lookup
        this.containerPadding = {
            top: parseInt(this.$container.css('padding-top'), 10),
            right: parseInt(this.$container.css('padding-right'), 10),
            bottom: parseInt(this.$container.css('padding-bottom'), 10),
            left: parseInt(this.$container.css('padding-left'), 10)
        };

        this.imageBorderWidth = {
            top: parseInt(this.$image.css('border-top-width'), 10),
            right: parseInt(this.$image.css('border-right-width'), 10),
            bottom: parseInt(this.$image.css('border-bottom-width'), 10),
            left: parseInt(this.$image.css('border-left-width'), 10)
        };

        // Attach event handlers to the newly minted DOM elements
        this.$overlay.hide().on('click', function () {
            self.end();
            return false;
        });

        this.$lightbox.hide().on('click', function (event) {
            if ($(event.target).attr('id') === 'lightbox') {
                self.end();
            }
            return false;
        });

        this.$outerContainer.on('click', function (event) {
            if ($(event.target).attr('id') === 'lightbox') {
                self.end();
            }
            return false;
        });

        this.$lightbox.find('.lb-prev').on('click', function () {
            if (self.currentImageIndex === 0) {
                self.changeImage(self.album.length - 1);
            } else {
                self.changeImage(self.currentImageIndex - 1);
            }
            return false;
        });

        this.$lightbox.find('.lb-next').on('click', function () {
            if (self.currentImageIndex === self.album.length - 1) {
                self.changeImage(0);
            } else {
                self.changeImage(self.currentImageIndex + 1);
            }
            return false;
        });

        /*
         Show context menu for image on right-click

         There is a div containing the navigation that spans the entire image and lives above of it. If
         you right-click, you are right clicking this div and not the image. This prevents users from
         saving the image or using other context menu actions with the image.

         To fix this, when we detect the right mouse button is pressed down, but not yet clicked, we
         set pointer-events to none on the nav div. This is so that the upcoming right-click event on
         the next mouseup will bubble down to the image. Once the right-click/contextmenu event occurs
         we set the pointer events back to auto for the nav div so it can capture hover and left-click
         events as usual.
         */
        this.$nav.on('mousedown', function (event) {
            if (event.which === 3) {
                self.$nav.css('pointer-events', 'none');

                self.$lightbox.one('contextmenu', function () {
                    setTimeout(function () {
                        this.$nav.css('pointer-events', 'auto');
                    }.bind(self), 0);
                });
            }
        });


        this.$lightbox.find('.lb-loader, .lb-close').on('click', function () {
            self.end();
            return false;
        });
    };

    // Show overlay and lightbox. If the image is part of a set, add siblings to album array.
    Lightbox.prototype.start = function ($link) {
        var self = this;
        var $window = $(window);

        $window.on('resize', $.proxy(this.sizeOverlay, this));

        $('select, object, embed').css({
            visibility: 'hidden'
        });

        this.sizeOverlay();

        this.album = [];
        var imageNumber = 0;

        function addToAlbum($link) {
            self.album.push({
                link: $link.attr('href'),
                title: $link.attr('data-title') || $link.attr('title')
            });
        }

        // Support both data-lightbox attribute and rel attribute implementations
        var dataLightboxValue = $link.attr('data-lightbox');
        var $links;

        if (dataLightboxValue) {
            $links = $($link.prop('tagName') + '[data-lightbox="' + dataLightboxValue + '"]');
            for (var i = 0; i < $links.length; i = ++i) {
                addToAlbum($($links[i]));
                if ($links[i] === $link[0]) {
                    imageNumber = i;
                }
            }
        } else {
            if ($link.attr('rel') === 'lightbox') {
                // If image is not part of a set
                addToAlbum($link);
            } else {
                // If image is part of a set
                $links = $($link.prop('tagName') + '[rel="' + $link.attr('rel') + '"]');
                for (var j = 0; j < $links.length; j = ++j) {
                    addToAlbum($($links[j]));
                    if ($links[j] === $link[0]) {
                        imageNumber = j;
                    }
                }
            }
        }

        // Position Lightbox
        var top = $window.scrollTop() + this.options.positionFromTop;
        var left = $window.scrollLeft();
        this.$lightbox.css({
            top: top + 'px',
            left: left + 'px'
        }).fadeIn(this.options.fadeDuration);

        // Disable scrolling of the page while open
        if (this.options.disableScrolling) {
            $('body').addClass('lb-disable-scrolling');
        }

        this.changeImage(imageNumber);
    };

    // Hide most UI elements in preparation for the animated resizing of the lightbox.
    Lightbox.prototype.changeImage = function (imageNumber) {
        var self = this;

        this.disableKeyboardNav();
        var $image = this.$lightbox.find('.lb-image');

        this.$overlay.fadeIn(this.options.fadeDuration);

        $('.lb-loader').fadeIn('slow');
        this.$lightbox.find('.lb-image, .lb-nav, .lb-prev, .lb-next, .lb-dataContainer, .lb-numbers, .lb-caption').hide();

        this.$outerContainer.addClass('animating');

        // When image to show is preloaded, we send the width and height to sizeContainer()
        var preloader = new Image();
        preloader.onload = function () {
            var $preloader;
            var imageHeight;
            var imageWidth;
            var maxImageHeight;
            var maxImageWidth;
            var windowHeight;
            var windowWidth;

            $image.attr('src', self.album[imageNumber].link);

            $preloader = $(preloader);

            $image.width(preloader.width);
            $image.height(preloader.height);

            if (self.options.fitImagesInViewport) {
                // Fit image inside the viewport.
                // Take into account the border around the image and an additional 10px gutter on each side.

                windowWidth = $(window).width();
                windowHeight = $(window).height();
                maxImageWidth = windowWidth - self.containerPadding.left - self.containerPadding.right - self.imageBorderWidth.left - self.imageBorderWidth.right - 20;
                maxImageHeight = windowHeight - self.containerPadding.top - self.containerPadding.bottom - self.imageBorderWidth.top - self.imageBorderWidth.bottom - 120;

                // Check if image size is larger then maxWidth|maxHeight in settings
                if (self.options.maxWidth && self.options.maxWidth < maxImageWidth) {
                    maxImageWidth = self.options.maxWidth;
                }
                if (self.options.maxHeight && self.options.maxHeight < maxImageWidth) {
                    maxImageHeight = self.options.maxHeight;
                }

                // Is there a fitting issue?
                if ((preloader.width > maxImageWidth) || (preloader.height > maxImageHeight)) {
                    if ((preloader.width / maxImageWidth) > (preloader.height / maxImageHeight)) {
                        imageWidth = maxImageWidth;
                        imageHeight = parseInt(preloader.height / (preloader.width / imageWidth), 10);
                        $image.width(imageWidth);
                        $image.height(imageHeight);
                    } else {
                        imageHeight = maxImageHeight;
                        imageWidth = parseInt(preloader.width / (preloader.height / imageHeight), 10);
                        $image.width(imageWidth);
                        $image.height(imageHeight);
                    }
                }
            }
            self.sizeContainer($image.width(), $image.height());
        };

        preloader.src = this.album[imageNumber].link;
        this.currentImageIndex = imageNumber;
    };

    // Stretch overlay to fit the viewport
    Lightbox.prototype.sizeOverlay = function () {
        this.$overlay
            .width($(document).width())
            .height($(document).height());
    };

    // Animate the size of the lightbox to fit the image we are showing
    Lightbox.prototype.sizeContainer = function (imageWidth, imageHeight) {
        var self = this;

        var oldWidth = this.$outerContainer.outerWidth();
        var oldHeight = this.$outerContainer.outerHeight();
        var newWidth = imageWidth + this.containerPadding.left + this.containerPadding.right + this.imageBorderWidth.left + this.imageBorderWidth.right;
        var newHeight = imageHeight + this.containerPadding.top + this.containerPadding.bottom + this.imageBorderWidth.top + this.imageBorderWidth.bottom;

        function postResize() {
            self.$lightbox.find('.lb-dataContainer').width(newWidth);
            self.$lightbox.find('.lb-prevLink').height(newHeight);
            self.$lightbox.find('.lb-nextLink').height(newHeight);
            self.showImage();
        }

        if (oldWidth !== newWidth || oldHeight !== newHeight) {
            this.$outerContainer.animate({
                width: newWidth,
                height: newHeight
            }, this.options.resizeDuration, 'swing', function () {
                postResize();
            });
        } else {
            postResize();
        }
    };

    // Display the image and its details and begin preload neighboring images.
    Lightbox.prototype.showImage = function () {
        this.$lightbox.find('.lb-loader').stop(true).hide();
        this.$lightbox.find('.lb-image').fadeIn(this.options.imageFadeDuration);

        this.updateNav();
        this.updateDetails();
        this.preloadNeighboringImages();
        this.enableKeyboardNav();
    };

    // Display previous and next navigation if appropriate.
    Lightbox.prototype.updateNav = function () {
        // Check to see if the browser supports touch events. If so, we take the conservative approach
        // and assume that mouse hover events are not supported and always show prev/next navigation
        // arrows in image sets.
        var alwaysShowNav = false;
        try {
            document.createEvent('TouchEvent');
            alwaysShowNav = (this.options.alwaysShowNavOnTouchDevices) ? true : false;
        } catch (e) {
        }

        this.$lightbox.find('.lb-nav').show();

        if (this.album.length > 1) {
            if (this.options.wrapAround) {
                if (alwaysShowNav) {
                    this.$lightbox.find('.lb-prev, .lb-next').css('opacity', '1');
                }
                this.$lightbox.find('.lb-prev, .lb-next').show();
            } else {
                if (this.currentImageIndex > 0) {
                    this.$lightbox.find('.lb-prev').show();
                    if (alwaysShowNav) {
                        this.$lightbox.find('.lb-prev').css('opacity', '1');
                    }
                }
                if (this.currentImageIndex < this.album.length - 1) {
                    this.$lightbox.find('.lb-next').show();
                    if (alwaysShowNav) {
                        this.$lightbox.find('.lb-next').css('opacity', '1');
                    }
                }
            }
        }
    };

    // Display caption, image number, and closing button.
    Lightbox.prototype.updateDetails = function () {
        var self = this;

        // Enable anchor clicks in the injected caption html.
        // Thanks Nate Wright for the fix. @https://github.com/NateWr
        if (typeof this.album[this.currentImageIndex].title !== 'undefined' &&
            this.album[this.currentImageIndex].title !== '') {
            var $caption = this.$lightbox.find('.lb-caption');
            if (this.options.sanitizeTitle) {
                $caption.text(this.album[this.currentImageIndex].title);
            } else {
                $caption.html(this.album[this.currentImageIndex].title);
            }
            $caption.fadeIn('fast')
                .find('a').on('click', function (event) {
                if ($(this).attr('target') !== undefined) {
                    window.open($(this).attr('href'), $(this).attr('target'));
                } else {
                    location.href = $(this).attr('href');
                }
            });
        }

        if (this.album.length > 1 && this.options.showImageNumberLabel) {
            var labelText = this.imageCountLabel(this.currentImageIndex + 1, this.album.length);
            this.$lightbox.find('.lb-number').text(labelText).fadeIn('fast');
        } else {
            this.$lightbox.find('.lb-number').hide();
        }

        this.$outerContainer.removeClass('animating');

        this.$lightbox.find('.lb-dataContainer').fadeIn(this.options.resizeDuration, function () {
            return self.sizeOverlay();
        });
    };

    // Preload previous and next images in set.
    Lightbox.prototype.preloadNeighboringImages = function () {
        if (this.album.length > this.currentImageIndex + 1) {
            var preloadNext = new Image();
            preloadNext.src = this.album[this.currentImageIndex + 1].link;
        }
        if (this.currentImageIndex > 0) {
            var preloadPrev = new Image();
            preloadPrev.src = this.album[this.currentImageIndex - 1].link;
        }
    };

    Lightbox.prototype.enableKeyboardNav = function () {
        $(document).on('keyup.keyboard', $.proxy(this.keyboardAction, this));
    };

    Lightbox.prototype.disableKeyboardNav = function () {
        $(document).off('.keyboard');
    };

    Lightbox.prototype.keyboardAction = function (event) {
        var KEYCODE_ESC = 27;
        var KEYCODE_LEFTARROW = 37;
        var KEYCODE_RIGHTARROW = 39;

        var keycode = event.keyCode;
        var key = String.fromCharCode(keycode).toLowerCase();
        if (keycode === KEYCODE_ESC || key.match(/x|o|c/)) {
            this.end();
        } else if (key === 'p' || keycode === KEYCODE_LEFTARROW) {
            if (this.currentImageIndex !== 0) {
                this.changeImage(this.currentImageIndex - 1);
            } else if (this.options.wrapAround && this.album.length > 1) {
                this.changeImage(this.album.length - 1);
            }
        } else if (key === 'n' || keycode === KEYCODE_RIGHTARROW) {
            if (this.currentImageIndex !== this.album.length - 1) {
                this.changeImage(this.currentImageIndex + 1);
            } else if (this.options.wrapAround && this.album.length > 1) {
                this.changeImage(0);
            }
        }
    };

    // Closing time. :-(
    Lightbox.prototype.end = function () {
        this.disableKeyboardNav();
        $(window).off('resize', this.sizeOverlay);
        this.$lightbox.fadeOut(this.options.fadeDuration);
        this.$overlay.fadeOut(this.options.fadeDuration);
        $('select, object, embed').css({
            visibility: 'visible'
        });
        if (this.options.disableScrolling) {
            $('body').removeClass('lb-disable-scrolling');
        }
    };

    return new Lightbox();
}));

var lpB2BClientsHandler;

(function ($) {
    "use strict";
    var LpB2BClientsHandler = function () {
        var self = this;

        this.ready = function () {
            if ($('.lp-b2b-clients').length !== 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.root = $('html, body');
            this.header = $('.header');
            this.menuTrigger = $('.hamburger');
            this.goTo = $('.go-to');
            this.partnersSlider = $('.partners').find('ul');
            this.prizesCarusel = $('.prizes').find('.prizes__mobile ul');
        };

        this.handleEvents = function () {

            /**
             * Add or remove a active class to menu trigger by click
             * Also "menu-open" class will be added on header
             */
            this.menuTrigger.on('click', function () {
                //$(this).toggleClass('is-active');
                self.header.toggleClass('menu-open');
            });

            // Close Mobile Menu on scroll
            $(window).on('scroll', function () {
                if (self.header.hasClass('menu-open')) {
                    self.header.removeClass('menu-open');
                }
            });

            // Close Mobile Menu on click outside of menu div
            $(document).on('click', function (e) {
                if ($(e.target).closest('.header__menu').length === 0) {
                    self.header.removeClass('menu-open');
                }
            });

            if (this.goTo.length != 0) {
                /**
                 * Function to scroll to section
                 */
                this.goTo.on('click tap', function (e) {
                    e.preventDefault();
                    var target = $(this).attr('href').replace('/', '');
                    self.root.animate({
                        scrollTop: $(target).offset().top - 150
                    }, 1000);
                })
            }

            // Init partners slider
            this.partnersSlider.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 8,
                slidesToScroll: 4,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 319,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 539,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 1099,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1199,
                        settings: {
                            slidesToShow: 6,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1365,
                        settings: {
                            slidesToShow: 8,
                            slidesToScroll: 4,
                            dots: false,
                            arrows: true,
                        }
                    },
                ]
            });

            // Init prizes carousel
            this.prizesCarusel.slick({
                infinite: false,
                arrows: false,
                dots: true,
                slidesToShow: 1,
                slidesToScroll: 1
            });

        };
    };

    lpB2BClientsHandler = new LpB2BClientsHandler();

    $(document).ready(function () {
        lpB2BClientsHandler.ready();
    });
})(jQuery);

var lpB2BMerchantsHandler;

(function ($) {
    "use strict";
    var LpB2BMerchantsHandler = function () {
        var self = this;

        this.ready = function () {
            if ($('.lp-b2b-merchants').length !== 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.root = $('html, body');
            this.goTo = $('.go-to');
            this.advantagesSection = $('.advantages-section');
            this.cardsCarousel = $('.cards');
            this.partnersSlider = $('.partners').find('ul');
        };

        this.handleEvents = function () {

            if (this.goTo.length != 0) {
                /**
                 * Function to scroll to section
                 */
                this.goTo.on('click tap', function (e) {
                    e.preventDefault();
                    var target = $(this).attr('href').replace('/', '');
                    self.root.animate({
                        scrollTop: $(target).offset().top - 150
                    }, 1000);
                })
            }

            /**
             * Detect if Advantages section is in screen
             * - If section is in screen add 'active' class
             */
            $(window).on('scroll', function() {
                var windowPosition = $(window).scrollTop();
                var sectionPosition = $('.advantages-section')[0].offsetTop - 500;
                if (windowPosition >= sectionPosition) {
                    self.advantagesSection.addClass('active');
                }
            });

            // init cards slider
            this.cardsCarousel.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 475,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

            // init partners slider
            this.partnersSlider.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 8,
                slidesToScroll: 4,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 319,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 539,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 1099,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1199,
                        settings: {
                            slidesToShow: 6,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1365,
                        settings: {
                            slidesToShow: 8,
                            slidesToScroll: 4,
                            dots: false,
                            arrows: true,
                        }
                    },
                ]
            });

        };
    };

    lpB2BMerchantsHandler = new LpB2BMerchantsHandler();

    $(document).ready(function () {
        lpB2BMerchantsHandler.ready();
    });
})(jQuery);

var lpCalendarHandler;

(function ($) {
    "use strict";
    var LpCalendarHandler = function () {
        var self = this;

        this.ready = function () {
            if ($('.lp-calendar').length !== 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.partnersSlider = $('.partners').find('ul');
        };

        this.handleEvents = function () {

            // init partners slider
            this.partnersSlider.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 8,
                slidesToScroll: 4,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 319,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 539,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 1099,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1199,
                        settings: {
                            slidesToShow: 6,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1365,
                        settings: {
                            slidesToShow: 8,
                            slidesToScroll: 4,
                            dots: false,
                            arrows: true,
                        }
                    },
                ]
            });

        };
    };

    lpCalendarHandler = new LpCalendarHandler();

    $(document).ready(function () {
        lpCalendarHandler.ready();
    });
})(jQuery);

var lpCampaignsHandler;

(function ($) {
    "use strict";
    var LpCampaignsHandler = function () {
        var self = this;

        this.lpCampaignPersoanaDeContact = '<div><p>Această informație este necesară pentru identificare în vederea inițierii sau desfășurării relației contractuale</p></div>';
        this.lpCampaignCodFiscal = '<div><p>Această informație este necesară pentru identificare în vederea inițierii sau desfășurării relației contractuale</p></div>';
        this.lpCampaignNrAngajati = '<div><p>Această informație este necesară pentru a-ți propune oferta personalizata în vederea inițierii sau desfășurării relației contractuale</p></div>';
        this.lpCampaignTelefon = '<div><p>Această informație este necesară pentru a confirma datele fiscale și oferta personalizată în vederea inițierii sau desfășurării relației contractuale</p></div>';
        this.lpCampaignEmail = '<div><p>Acest câmp este obligatoriu de completat doar dacă alegeți să primiți comunicări comerciale și/sau generale prin e-mail</p></div>';

        // Tichete cadou
        this.valoareImpozabilaTC = 0;
        this.impozitPeVenitulSalarial = 0.1;
        this.impozitPeVenitulSalarialTC = 0;
        this.valoareNetaTC = 0;
        this.valoareImpozabilaNetaTC = 0;
        this.taxeSocialeSalariale = 0.35;
        this.taxeSocialeSalarialeTC = 0;
        this.valoareSalarialaBrutaTC = 0;
        this.taxeSocialePatronaleMinime = 0.023;
        this.taxeSocialePatronaleMinimeTC = 0;
        this.totalCheltuieliLunareTC = 0;

        // Suma acordata in bani
        this.valoareImpozabilaEchivalentNumerarBani = 0;
        this.valoareSumaNetaBani = 0;
        this.impozitPeVenitSalarialBani = 0;
        this.valoareImpozabilaBani = 0;
        this.taxeSocialeSalarialeBani = 0;
        this.valoareSalarialaBrutaBani = 0;
        this.taxeSocialePatronaleMinimeProcentBani = 0.0225;
        this.taxeSocialePatronaleMinimeBani = 0;
        this.totalCheltuieliLunareBani = 0;
        this.economieRealizata = 0;


        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.root = $('html, body');
            this.lpCampaigns = $('.lp-campaigns');
            this.menuLpCampaigns = $('.menu-lp-campaigns');
            this.navLpCampaigns = $('.nav-lp-campaigns');
            this.allOffers = this.lpCampaigns.find('.all-offers');
            this.tooltipPersoanaDeContact = $('.pdc-tipsy-form');
            this.tooltipCodFiscal = $('.cf-tipsy-form');
            this.tooltipNrAngajati = $('.nr-tipsy-form');
            this.tooltipEmail = $('.email-tipsy-form');
            this.tooltipTelefon = $('.telefon-tipsy-form');
            this.goTo = $('.go-to');
            this.sumRange = $('#sumRange');
            this.sumValue = $('#sumValue');
            this.noEmployeesRange = $('#noEmployeesRange');
            this.noEmployeesValue = $('#noEmployeesValue');
            this.valueElt = $('.value');

        };

        this.handleEvents = function () {

            if (this.lpCampaigns.length != 0) {

                // Init tbe economy Gift simulator
                this.simulatorGiftEconomy();

                // Init Slick carousel
                this.allOffers.slick({
                    infinite: true,
                    dots: false,
                    speed: 500,
                    arrows: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    adaptiveHeight: true,
                    mobileFirst: true,
                    responsive: [
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 992,
                            settings: {
                                adaptiveHeight: false,
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });

                if (this.goTo.length != 0) {
                    /**
                     * Function to scroll to section
                     */
                    this.goTo.on('click tap', function (e) {
                        e.preventDefault();
                        var target = $(this).attr('href').replace('/', '');
                        self.root.animate({
                            scrollTop: $(target).offset().top - 150
                        }, 1000);
                    })
                }

                // set the header fixed according to scroll position
                $(window).on('scroll', function () {
                    if ($(this).scrollTop() > 10) {
                        self.menuLpCampaigns.addClass('sticky');
                        self.navLpCampaigns.addClass('sticky');
                    } else {
                        self.menuLpCampaigns.removeClass('sticky');
                        self.navLpCampaigns.removeClass('sticky');
                    }
                });

                // Init tooltips from form
                this.drwaTooltip(this.tooltipPersoanaDeContact, this.lpCampaignPersoanaDeContact, 'tipsyForm');
                this.drwaTooltip(this.tooltipCodFiscal, this.lpCampaignCodFiscal, 'cfTipsyForm');
                this.drwaTooltip(this.tooltipNrAngajati, this.lpCampaignNrAngajati, 'nrTipsyForm');
                this.drwaTooltip(this.tooltipEmail, this.lpCampaignEmail, 'emailTipsyForm');
                this.drwaTooltip(this.tooltipTelefon, this.lpCampaignTelefon, 'telefonTipsyForm');

                // init "Suma acordata" range slider
                this.initRangeSlider(this.sumRange, this.sumValue);
                // init "Numarul de angajati slider"
                this.initRangeSlider(this.noEmployeesRange, this.noEmployeesValue);

                /**
                 * Loop through every input
                 * and validate if the value entered is within the set range
                 */
                this.valueElt.each(function (index, item) {
                    $(item).on('change', function () {
                        var elt = $(this);
                        var max = $(item).attr('max');
                        self.validateMax(elt, max);
                    });
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.sumValue.on('change', function () {
                    var sumCurrentVal = $(this).val();
                    self.sumRange.val(sumCurrentVal).change();
                    self.simulatorGiftEconomy();
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.noEmployeesValue.on('change', function () {
                    var noCurrentVal = $(this).val();
                    self.noEmployeesRange.val(noCurrentVal).change();
                    self.simulatorGiftEconomy();
                });

            }
        };

        /**
         * Function to draw a tooltip element
         * @param element - target DOM element
         * @param elementHtml - the HTML code to show inside tooltip
         * @param elementId
         */
        this.drwaTooltip = function (element, elementHtml, elementId) {
            if (element.length != 0) {
                element.tipsy({
                    aria: false,
                    className: null,
                    id: elementId,
                    delayIn: 0,
                    delayOut: 0,
                    fade: false,
                    fadeInTime: 400,
                    fadeOutTime: 400,
                    shadow: false,
                    shadowBlur: 8,
                    shadowOpacity: 1,
                    shadowSpread: 0,
                    fallback: '',
                    gravity: 'n',
                    html: true,
                    live: false,
                    offset: 5,
                    offsetLeft: -140,
                    offsetTop: 10,
                    opacity: 1,
                    title: function () {
                        return elementHtml;
                    },
                    trigger: 'interactive',
                    theme: ''
                });
            }
        };

        /**
         * Function to validate if the value entered is within the set range
         * @param input
         * @param max
         */
        this.validateMax = function (input, max) {
            var value = input.val();
            if (parseInt(value) > parseInt(max)) {
                input.addClass('error');
            } else {
                input.removeClass('error');
            }
        };

        /**
         * Function to init the range slider with predefined options
         * @param parent
         * @param input
         */
        this.initRangeSlider = function (parent, input) {
            parent.rangeslider({

                // Feature detection the default is `true`.
                // Set this to `false` if you want to use
                // the polyfill also in Browsers which support
                // the native <input type="range"> element.
                polyfill: false,

                // Default CSS classes
                rangeClass: 'rangeslider',
                disabledClass: 'rangeslider--disabled',
                horizontalClass: 'rangeslider--horizontal',
                verticalClass: 'rangeslider--vertical',
                fillClass: 'rangeslider__fill',
                handleClass: 'rangeslider__handle',

                // Callback function
                onInit: function () {
                    $('.rangeslider__handle').css('left', '-1px');
                },

                // Callback function
                onSlide: function (position, value) {
                    input.val(value);
                    self.simulatorGiftEconomy();
                }
            });
        };

        /**
         * Function that updates all the calculations values from
         * Economy Gift Simulator
         */
        this.simulatorGiftEconomy = function () {
            var amount = parseInt(this.sumValue.val());
            var noOfEmployees = parseInt(this.noEmployeesValue.val());

            // Tichete cadou
            this.valoareImpozabilaTC = parseFloat(amount - 150);
            this.impozitPeVenitulSalarialTC = this.impozitPeVenitulSalarial * this.valoareImpozabilaTC;
            this.valoareNetaTC = amount - this.impozitPeVenitulSalarialTC;
            this.impozitPeVenitulSalarialTC = this.valoareImpozabilaTC * this.impozitPeVenitulSalarial;
            this.valoareImpozabilaNetaTC = this.valoareImpozabilaTC;
            this.taxeSocialeSalarialeTC = this.taxeSocialeSalariale * this.valoareImpozabilaNetaTC;
            this.valoareSalarialaBrutaTC = this.taxeSocialeSalarialeTC + this.valoareImpozabilaNetaTC;
            this.taxeSocialePatronaleMinimeTC = this.valoareSalarialaBrutaTC * this.taxeSocialePatronaleMinime;
            this.totalCheltuieliLunareTC = this.valoareNetaTC + this.impozitPeVenitulSalarialTC + this.taxeSocialeSalarialeTC + this.taxeSocialePatronaleMinimeTC;

            // Suma acordata in bani
            this.valoareImpozabilaEchivalentNumerarBani = amount;
            this.impozitPeVenitSalarialBani = this.impozitPeVenitulSalarial * this.valoareImpozabilaEchivalentNumerarBani;
            this.valoareSumaNetaBani = amount - this.impozitPeVenitSalarialBani;
            this.impozitPeVenitSalarialBani = parseFloat((this.valoareSumaNetaBani / (1 - this.impozitPeVenitulSalarial)) - this.valoareSumaNetaBani.toFixed(2));
            this.valoareImpozabilaBani = this.impozitPeVenitSalarialBani + this.valoareSumaNetaBani;
            this.taxeSocialeSalarialeBani = parseFloat(((this.valoareImpozabilaBani / (1 - this.taxeSocialeSalariale)) - this.valoareImpozabilaBani).toFixed(2));
            this.valoareSalarialaBrutaBani = parseFloat((this.taxeSocialeSalarialeBani + this.valoareImpozabilaBani).toFixed(2));
            this.taxeSocialePatronaleMinimeBani = parseFloat((this.valoareSalarialaBrutaBani * this.taxeSocialePatronaleMinimeProcentBani).toFixed(2));
            this.totalCheltuieliLunareBani = this.taxeSocialePatronaleMinimeBani + this.valoareSalarialaBrutaBani;

            this.economieRealizata = parseFloat((this.totalCheltuieliLunareBani - this.totalCheltuieliLunareTC).toFixed(2));

            // update the HTML elements
            $('#totalCost').text((parseFloat(this.totalCheltuieliLunareTC) * noOfEmployees).toFixed(2));
            $('#totalEconomy').text((this.economieRealizata * noOfEmployees).toFixed(2));
        }
    };

    lpCampaignsHandler = new LpCampaignsHandler();

    $(document).ready(function () {
        lpCampaignsHandler.ready();
    });
})(jQuery);
var lpCazariHandler;

(function ($) {
    "use strict";
    var LpCazariHandler = function () {
        var self = this;
        var localResponse = [{"image":"\/sites\/default\/files\/2021-06\/restaurant-1_0.jpg","url":"\/ro\/node\/3613","title":"Test 3","description":"\u003Cp\u003ELorem ipsum.\u003C\/p\u003E","offerGift":"On","offerHoliday":"On","offerRestaurant":"Off","specialOffer":"On","specialOfferPromo":"...","offerLocation":"\u003Cdiv class=\u0022item-list\u0022\u003E\u003Cul class=\u0022shs\u0022\u003E\u003Cli\u003EMoldova\u003C\/li\u003E\u003Cli\u003EVaslui\u003C\/li\u003E\u003Cli\u003ENegresti\u003C\/li\u003E\u003C\/ul\u003E\u003C\/div\u003E"},{"image":"\/sites\/default\/files\/2021-06\/restaurant-2.jpg","url":"\/ro\/node\/3612","title":"Test 2","description":"\u003Cp\u003ELorem ipsum dolor sit amet.\u003C\/p\u003E","offerGift":"Off","offerHoliday":"On","offerRestaurant":"On","specialOffer":"Off","specialOfferPromo":"","offerLocation":"\u003Cdiv class=\u0022item-list\u0022\u003E\u003Cul class=\u0022shs\u0022\u003E\u003Cli\u003EDobrogea\u003C\/li\u003E\u003Cli\u003EConstanta\u003C\/li\u003E\u003Cli\u003EMamaia\u003C\/li\u003E\u003C\/ul\u003E\u003C\/div\u003E"},{"image":"\/sites\/default\/files\/2021-06\/restaurant-1.jpg","url":"\/ro\/node\/3611","title":"Test 1","description":"\u003Cp\u003ELorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.\u003C\/p\u003E","offerGift":"On","offerHoliday":"On","offerRestaurant":"On","specialOffer":"On","specialOfferPromo":"Oferta TEST","offerLocation":"\u003Cdiv class=\u0022item-list\u0022\u003E\u003Cul class=\u0022shs\u0022\u003E\u003Cli\u003EMoldova\u003C\/li\u003E\u003Cli\u003EIasi\u003C\/li\u003E\u003Cli\u003ETargu Frumos\u003C\/li\u003E\u003C\/ul\u003E\u003C\/div\u003E"}];
        this.response = [];
        this.offerTpl = '<div class="offers__item offers__item--{offerSpecial}">\n    <div class="inner">\n        <div class="image" data-image-src="{offerImg}"><a href="{offerUrl}"></a></div>\n        <div class="details">\n            <ul>\n                <li class="{offerGift}"><span>Cadou</span></li>\n                <li class="{offerHoliday}"><span>Card Vacanță</span></li>\n                <li class="{offerRestaurant}"><span>Restaurant</span></li>\n            </ul>\n            <h2>{offerTitle}</h2>\n            <p>{offerDescription}</p>\n        </div>\n        <div class="special-offer">\n            <p>{offerPromo}</p>\n        </div>\n        <div class="areas">\n            {offerArea}\n        </div>\n    </div>\n</div>';
        this.currentPage = 1;
        this.maxPerPage = 8;
        this.pageTpl = '<li><a href="#" data-page="{page}">{pageNumber}</a></li>';

        this.titleFilter = null;
        this.specialOfferFilter = null;
        this.foodOfferFilter = null;
        this.areaFilter = null;
        this.countyFilter = null;
        this.cityFilter = null;
        this.categoryFilter = null;

        this.cities = [];

        this.timer = 0;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.lpCazari = $('.lp-cazari');
            this.introSlider = this.lpCazari.find('.intro ul');
            this.allOffersContainer = this.lpCazari.find('.all-offers');
            this.errorWrapper = this.lpCazari.find('.errors-wrapper');
            this.pagination = this.lpCazari.find('.pagination ul');
            this.search = $('#searchLocation');
            this.specialOffer = $('#specialOffers');
            this.foodOffer = $('#foodOffers');
            this.turisticArea = $('#turisticArea');
            this.county = $('#county');
            this.city = $('#city');
            this.category = $('#category');
        };

        this.handleEvents = function () {

            if (this.lpCazari.length !== 0) {

                // prepopulate data with city by url
                if (this.getDataByParameter('city')) {
                    this.countyFilter = 1;
                    this.cityFilter = 1;
                }

                // prepopulate data with category (single/multiple) by url
                if (this.getDataByParameter('category')) {
                    this.categoryFilter = 1;
                }

                // Intro Slider
                this.introSlider.slick({
                    infinite: true,
                    dots: true,
                    arrows: false,
                    slidesToShow: 1,
                    slidesToScroll: 1
                });

                // Get Offers
                this.getOffers('', 1);

                // Draw Offers
                this.drawOffers(this.response.slice(0, this.currentPage * this.maxPerPage));

                // Draw Pagination
                this.drawPagination(this.response);

                // Get Cities
                this.getCities(this.response);

                // Pagination Click Event
                // this.pagination.find('li a').on('click', function (e) {
                //     e.preventDefault();
                //     var current = $(this);
                //     var parent = current.parents('li');
                //     parent.siblings().removeClass('current');
                //     parent.addClass('current');
                //     var currentPage = current.attr('data-page');
                //     self.drawOffers(self.response.slice((currentPage - 1) * self.maxPerPage, currentPage * self.maxPerPage));
                // });

                // Search title
                this.search.on('keyup', function () {
                    self.titleFilter = $(this).val();
                    self.handleSearch(self.titleFilter);
                });

                // Check special offers
                this.specialOffer.on('change', function () {
                    self.specialOfferFilter = $(this).is(":checked");
                    self.handleFilterChange('specialOffer', self.specialOfferFilter);
                });

                // Check Food offers
                this.foodOffer.on('change', function () {
                    self.foodOfferFilter = $(this).is(":checked");
                    self.handleFilterChange('foodOffer', self.foodOfferFilter);
                });

                // Select area
                this.turisticArea.on('change', function (e) {
                    self.areaFilter = $(this).val();
                    self.handleFilterChange('area', self.areaFilter);
                });

                // Select county
                this.county.on('change', function (e) {
                    self.countyFilter = $(this).val();
                    self.handleFilterChange('county', self.countyFilter);
                });

                // Select city
                this.city.on('change', function (e) {
                    self.cityFilter = $(this).val();
                    self.handleFilterChange('city', self.cityFilter);
                });

                // Select category
                this.category.on('change', function (e) {
                    self.categoryFilter = $(this).val();
                    self.handleFilterChange('category', self.categoryFilter);
                });

            }

        };

        this.getDataByParameter = function (name, url) {
            if (!url) url = window.location.search.substring(1);
            var URLVariables = url.split('&'),
                ParameterName,
                ParameterCategory,
                countyVal = null,
                cityVal = null;

            for (var i = 0; i < URLVariables.length; i++) {
                var parameter = URLVariables[i].split('=');
                var parameterName = parameter[0];
                var parameterValue = parameter[1];

                if (parameterName === 'city') {
                    console.log(parameterValue);

                }
                if (parameterName === 'category') {
                    var categories = parameterValue.split(",");
                    console.log(categories);
                }

            }
            this.county.val(countyVal);
            //this.populateFilters('city');
            setTimeout(function() {
                self.city.val(cityVal);
            },500);
            this.cityFilter = cityVal;
            //this.handleFilterChange();
        }

        /**
         * Getting Offers from JSON with Ajax & Posts Navigation
         * @param type
         * @param page
         */
        this.getOffers = function (type, page) {
            this.response = localResponse;
            var url = '/api/offers?page=' + page;

            if (this.areaFilter) {
                url += '&loc=' + this.areaFilter;
            } else if (this.countyFilter) {
                url += '&loc=' + this.countyFilter;
            } else if (this.cityFilter) {
                url += '&loc=' + this.cityFilter;
            }

            if (this.titleFilter) {
                url += '&title=' + this.titleFilter;
            }

            if (this.specialOfferFilter) {
                url += '&field_special_offer=' + this.specialOfferFilter;
            }

            if (this.foodOfferFilter) {
                url += '&field_food=' + this.foodOfferFilter;
            }

            $.ajax({
                type: "GET",
                dataType: "json",
                url: url,
                success: function (response) {
                    // Do something
                }
            });

        };

        /**
         * Function of set offers image
         */
        this.drawBackgroundImage = function () {
            $('[data-image-src]').each(function () {
                var imgSrc = $(this).attr('data-image-src');
                if (imgSrc) {
                    $(this).css({
                        'background': 'url(' + imgSrc + ') no-repeat center center/cover'
                    });
                }
            });
        };

        /**
         * Function of getting Offers for each page
         * @param data
         */
        this.drawOffers = function (data) {
            this.allOffersContainer.html('');
            if (data.length !== 0) {
                this.errorWrapper.addClass('d-none');
                $.each(data, function (index, element) {
                    var offerElt = self.offerTpl
                        .replace('{offerSpecial}', element.specialOffer === 'On' ? 'special' : '')
                        .replace('{offerImg}', element.image)
                        .replace('{offerUrl}', element.url)
                        .replace('{offerGift}', element.offerGift === 'On' ? 'active' : '')
                        .replace('{offerHoliday}', element.offerHoliday === 'On' ? 'active' : '')
                        .replace('{offerRestaurant}', element.offerRestaurant === 'On' ? 'active' : '')
                        .replace('{offerTitle}', element.title)
                        .replace('{offerDescription}', element.description)
                        .replace('{offerPromo}', element.specialOfferPromo)
                        .replace('{offerArea}', element.offerLocation);
                    self.allOffersContainer.append($(offerElt));
                });
                this.drawBackgroundImage();
            } else {
                this.errorWrapper.removeClass('d-none');
            }
        };

        /**
         * Function of drawing pagination
         * @param data
         */
        this.drawPagination = function (data) {
            // this.pagination.html('');
            // var pageNumber = Math.ceil(data.length / this.maxPerPage);
            // for (var i = 1; i <= pageNumber; i++) {
            //     var newPage = this.pageTpl
            //         .replace("{page}", i)
            //         .replace("{pageNumber}", i);
            //     this.pagination.append($(newPage));
            //     this.pagination.find('li').first().addClass('current');
            // }
            $('.pagination').asPaginator(200, {
                currentPage: 1,
                visibleNum: {
                    0: 4,
                    480: 4,
                    960: 4
                },
                tpl: function() {
                    return '<ul>{{first}}{{prev}}{{altLists}}{{next}}{{last}}</ul>';
                },
                components: {
                    first: true,
                    prev: true,
                    next: true,
                    last: true,
                    altLists: true
                },
                onChange: function(page) {
                    var url = '' + page;
                    $.ajax({
                        url: url,
                        dataType: 'json',
                        success: function(data) {

                        }
                    })
                }
            });
        };

        /**
         * Function of getting cities
         * @param data
         */
        this.getCities = function (data) {
            var cities = [];
            var allCities = [];
            $.each(data, function (index, element) {
                allCities.push(element.city);
            });
            $.each(allCities, function (index, element) {
                if ($.inArray(element, cities) === -1) {
                    cities.push(element);
                }
            });
            this.cities = cities;
            this.drawCityOptions(this.cities)
        };

        /**
         * Function of populate/draw city select
         * @param data
         */
        this.drawCityOptions = function (data) {
            $.each(data, function (index, element) {
                var option = $('<option>');
                option.val(element).text(element);
                option.appendTo(self.city);
            });
        };

        /**
         * Function of filter options
         * @param type
         * @param value
         */
        this.handleFilterChange = function (type, value) {
            var result = [];
            self.currentPage = 1;
            self.maxPerPage = 8;

            if (value.length !== 0) {
                self.getOffers(type, 1);
            } else {
                result = self.response;
            }
            self.drawOffers(result.slice(0, self.currentPage * self.maxPerPage));
            self.drawPagination(result);
        };

        this.handleSearch = function (value) {
            clearTimeout(this.timer);
            this.timer = setTimeout(function () {
                self.handleFilterChange('title', value);
            }, 1000);
        }

    };

    lpCazariHandler = new LpCazariHandler();

    $(document).ready(function () {
        lpCazariHandler.ready();
    });
})(jQuery);

var lpLegalHandler;

(function ($) {
    "use strict";
    var LpLegalHandler = function () {
        var self = this;

        this.ready = function () {
            if ($('.lp-legal').length !== 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.articlesCarousel = $('.articles-carousel').find('.view-content');
        };

        this.handleEvents = function () {

            // init cards slider
            this.articlesCarousel.slick({
                dots: true,
                mobileFirst: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 475,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 4,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

            // init partners slider
            this.partnersSlider.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 8,
                slidesToScroll: 4,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 319,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 539,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 1099,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1199,
                        settings: {
                            slidesToShow: 6,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1365,
                        settings: {
                            slidesToShow: 8,
                            slidesToScroll: 4,
                            dots: false,
                            arrows: true,
                        }
                    },
                ]
            });

        };
    };

    lpLegalHandler = new LpLegalHandler();

    $(document).ready(function () {
        lpLegalHandler.ready();
    });
})(jQuery);

var lpMerchantHandler;

(function ($) {
    "use strict";
    var LpMerchantHandler = function () {
        var self = this;

        this.ready = function () {
            if ($('.lp-merchant').length !== 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.root = $('html, body');
            this.goTo = $('.go-to');
            this.tabNavigation = $('.tabs__navigation');
            this.tabContent = $('.tabs__content');
            this.tabMenu = this.tabNavigation.find('ul li');
            this.advantagesSection = $('.advantages-section');
            this.cardsCarousel = $('.cards');
            this.testimonialsSlider = $('.testimonials-slider');
            this.partnersSlider = $('.partners').find('ul');
        };

        this.handleEvents = function () {

            if (this.goTo.length != 0) {
                /**
                 * Function to scroll to section
                 */
                this.goTo.on('click tap', function (e) {
                    e.preventDefault();
                    var target = $(this).attr('href').replace('/', '');
                    self.root.animate({
                        scrollTop: $(target).offset().top - 150
                    }, 1000);
                })
            }

            // tabs section
            this.tabMenu.on('click tap', function (e) {
                e.preventDefault();

                var currentElement = $(this);
                var element = currentElement.find('a').attr('href');

                // remove active class from other elements
                currentElement.siblings('li').removeClass('active');

                // add class active to selected element
                currentElement.addClass('active');

                // hide all divs and show the correct one
                self.tabContent.find('.tab-item').hide();
                $(element).show();

            });

            /**
             * Detect if Advantages section is in screen
             * - If section is in screen add 'active' class
             */
            $(window).on('scroll', function() {
                var windowPosition = $(window).scrollTop();
                var sectionPosition = $('.advantages-section')[0].offsetTop - 500;
                if (windowPosition >= sectionPosition) {
                    self.advantagesSection.addClass('active');
                }
            });

            // init cards slider
            this.cardsCarousel.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 475,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

            // init testimonials slider
            this.testimonialsSlider.slick({
                dots: true,
                arrows: false,
                mobileFirst: true,
                autoplay: true,
                autoplaySpeed: 5000,
                slidesToShow: 1,
                slidesToScroll: 1,
                speed: 300,
                cssEase: 'linear'
            });

            // init partners slider
            this.partnersSlider.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 8,
                slidesToScroll: 4,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 319,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 539,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 1099,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1199,
                        settings: {
                            slidesToShow: 6,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1365,
                        settings: {
                            slidesToShow: 8,
                            slidesToScroll: 4,
                            dots: false,
                            arrows: true,
                        }
                    },
                ]
            });

        };
    };

    lpMerchantHandler = new LpMerchantHandler();

    $(document).ready(function () {
        lpMerchantHandler.ready();
    });
})(jQuery);

var lpPersonnasHandler;

(function ($) {
    "use strict";
    var LpPersonnasHandler = function () {
        var self = this;

        this.ready = function () {
            if ($('.lp-personnas').length !== 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.root = $('html, body');
            this.header = $('.header');
            this.menuTrigger = $('.hamburger');
            this.goTo = $('.go-to');

            this.navigation = $('.tabs__navigation');
            this.tabContent = $('.tabs__content');
            this.tabMenu = this.navigation.find('ul li');

            this.partnersSlider = $('.partners').find('ul');
            this.testimonialsSlider = $('.testimonials-slider');
        };

        this.handleEvents = function () {

            /**
             * Add or remove a active class to menu trigger by click
             * Also "menu-open" class will be added on header
             */
            this.menuTrigger.on('click', function () {
                //$(this).toggleClass('is-active');
                self.header.toggleClass('menu-open');
            });

            // Close Mobile Menu on scroll
            $(window).on('scroll', function () {
                if (self.header.hasClass('menu-open')) {
                    self.header.removeClass('menu-open');
                }
            });

            // Close Mobile Menu on click outside of menu div
            $(document).on('click', function (e) {
                if ($(e.target).closest('.header__menu').length === 0) {
                    self.header.removeClass('menu-open');
                }
            });

            if (this.goTo.length != 0) {
                /**
                 * Function to scroll to section
                 */
                this.goTo.on('click tap', function (e) {
                    e.preventDefault();
                    var target = $(this).attr('href').replace('/', '');
                    self.root.animate({
                        scrollTop: $(target).offset().top - 150
                    }, 1000);
                })
            }

            // tabs section
            this.tabMenu.on('click tap', function (e) {
                e.preventDefault();

                var currentElement = $(this);
                var element = currentElement.find('a').attr('href');

                // remove active class from other elements
                currentElement.siblings('li').removeClass('active');

                // add class active to selected element
                currentElement.addClass('active');

                // hide all divs and show the correct one
                self.tabContent.find('.tab-item').hide();
                $(element).show();

            });

            // init partners slider
            this.partnersSlider.slick({
                dots: false,
                mobileFirst: true,
                slidesToShow: 8,
                slidesToScroll: 4,
                arrows: true,
                speed: 500,
                cssEase: 'linear',
                responsive: [
                    {
                        breakpoint: 319,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 539,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: true,
                            arrows: false,
                        }
                    },
                    {
                        breakpoint: 1099,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1199,
                        settings: {
                            slidesToShow: 6,
                            slidesToScroll: 3,
                            dots: false,
                            arrows: true,
                        }
                    },
                    {
                        breakpoint: 1365,
                        settings: {
                            slidesToShow: 8,
                            slidesToScroll: 4,
                            dots: false,
                            arrows: true,
                        }
                    },
                ]
            });

            // init testimonials slider
            this.testimonialsSlider.slick({
                dots: false,
                arrows: false,
                mobileFirst: true,
                autoplay: true,
                autoplaySpeed: 5000,
                slidesToShow: 1,
                slidesToScroll: 1,
                speed: 300,
                cssEase: 'linear',
            });

        };
    };

    lpPersonnasHandler = new LpPersonnasHandler();

    $(document).ready(function () {
        lpPersonnasHandler.ready();
    });
})(jQuery);

(function() {
  'use strict';

  // Your custom JavaScript goes here
})();



var videoMaskHandler;

(function ($) {
    "use strict";
    var VideoMaskHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.maskVideo = $('.mask-video');
            this.videoWrapper = this.maskVideo.find('.video-wrapper');
            this.playButton = this.maskVideo.find('.play');
            this.iframe = this.maskVideo.find('.iframe');
            this.window = $(window);
        };

        this.handleEvents = function () {

            this.handleWindowResize();

            this.window.on("resize", function () {
                self.handleWindowResize();
            });

            window.addEventListener("orientationchange", function () {
                self.handleWindowResize();
            });

            if (this.maskVideo.length > 0) {
                this.playButton.on('click', function () {
                    var btn = $(this);
                    var videoId = btn.attr('data-video-id');

                    if (self.is_touch_device()) {
                        self.videoWrapper.addClass('playing');
                    }

                    btn.fadeOut(200);
                    self.iframe.fadeIn(200);
                    self.iframe.find('iframe').attr('src', 'https://www.youtube.com/embed/' + videoId + '?autoplay=1');
                    return false;

                });

                $('body').on('click', function (e) {
                    var videoWrapperClass = $(e.target).prop('class');
                    if (videoWrapperClass != 'video-wrapper') {
                        self.videoWrapper.removeClass('playing');
                        self.iframe.find('iframe').attr('src', '');
                        self.playButton.fadeIn(200);
                    }
                });
            }

        };

        this.handleWindowResize = function () {
            this.windowWidth = this.window.width();
        };

        this.is_touch_device = function () {
            return 'ontouchstart' in window        // works on most browsers
                || navigator.maxTouchPoints;       // works on IE10/11 and Surface
        };
    };

    videoMaskHandler = new VideoMaskHandler();

    $(document).ready(function () {
        videoMaskHandler.ready();
    });
})(jQuery);
var menuHandler;

(function ($) {
    "use strict";
    var MenuHandler = function () {
        var self = this;
        this.currentWindowWidth = 0;
        this.elementsMovedToMobile = true;
        this.elementsMovedToDesktop = false;
        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
            this.currentWindowWidth = $(window).width();
        };

        this.handleDOM = function () {
            this.window = $(window);
        };

        this.handleEvents = function() {
            $("li.has-dropdown").each(function (index) {
                var li = $(this);
                li.attr("data-menu-index", index);
                var dropdown = li.find(".dropdown-content").first();
                dropdown.attr('data-menu-child-index', index);
            });
            self.handleWindowResize();
            this.window.on("resize", function() {
                self.handleWindowResize();
            });
            window.addEventListener("orientationchange", function() {
                self.handleWindowResize();
            });

        };

        this.handleWindowResize = function() {
            this.windowWidth = this.window.width();

            if (this.windowWidth >= 1280 && this.elementsMovedToMobile) {
                $("li.has-dropdown").each(function() {
                    var li = $(this);
                    var dropdown = li.find(".dropdown-content").first();
                    dropdown.appendTo(".sub-menu .container");
                });

                this.elementsMovedToDesktop = true;
                this.elementsMovedToMobile = false;
            } else if (this.elementsMovedToDesktop && this.windowWidth < 1280) {
                $(".sub-menu .dropdown-content").each(function () {
                    var dropdown = $(this);
                    var index = dropdown.attr("data-menu-child-index");
                    dropdown.appendTo("li.has-dropdown[data-menu-index="+index+"]");
                });

                this.elementsMovedToDesktop = false;
                this.elementsMovedToMobile = true;
            }
        };
    };

    menuHandler = new MenuHandler();

    $(document).ready(function () {
        menuHandler.ready();
    });
})(jQuery);
var newsArticlesHandler;

(function ($) {
    "use strict";
    var NewsArticlesHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.windowWidth = $(window).width();
            this.newsSelector = $('#newsSelector');
            this.newsTabs = $('.scroll-news-tab');
        };

        this.handleEvents = function () {
            /*if (self.newsSelector) {
             self.newsSelector.on('change', function () {
             $('.news-tabs li a').eq($(this).val()).tab('show');
             });
             }*/

            if (self.windowWidth < 768) {
                self.newsTabs.mCustomScrollbar({
                    axis: "x",
                    theme: "dark-thin",
                    autoExpandScrollbar: true,
                    advanced: {autoExpandHorizontalScroll: true}
                });
            }

        };
    };

    newsArticlesHandler = new NewsArticlesHandler();

    $(document).ready(function () {
        newsArticlesHandler.ready();
    });
})(jQuery);
var personalizareCarduriHandler;
var imagesRoot = imagesRoot || "";
(function ($) {
    "use strict";
    var PersonalizareCarduriHandler = function () {
        var self = this;
        this.thumbnailsPath = imagesRoot + "/images/personalizare-carduri/background-thumbnails/";
        this.backgroundsPath = imagesRoot + "/images/personalizare-carduri/backgrounds/";
        this.chipImage = imagesRoot + "/images/personalizare-carduri/chip.png";
        this.stampImage = imagesRoot + "/images/personalizare-carduri/tichet-restaurant-stamp.png";
        this.canvasShape = imagesRoot + "/images/personalizare-carduri/card-shape.svg";
        this.chipImageFabric = null;
        this.stampImageFabric = null;
        this.currentBackground = "";
        this.currentBackgroundFabric = null;
        this.currentCardNumber = "white";
        this.currentCardNumberFabric = null;

        this.logoBackground = "white";
        this.logoBackgroundFabric = null;
        this.logoImage = null;
        this.logoImageFabric = null;
        this.textColor = "white";
        this.cardName = "Nume";
        this.cardNameFabric = null;
        this.cardCompany = "Companie";
        this.cardCompanyFabric = null;
        this.cardCIF = "RO12345678";
        this.cardCIFFabric = null;

        this.cropper = null;
        this.canvas = null;
        this.cardWidth = 328;
        this.cardHeight = 206;
        var defaultThumbnails = [
            "83024229_thumb.jpg",
            "91762057_thumb.jpg",
            "104718223_thumb.jpg",
            "136390142_thumb.jpg",
            "158723483_thumb.jpg",
            "164549582_thumb.jpg",
            "450866737_thumb.jpg",
            "455071367_thumb.jpg",
            "460493577_thumb.jpg",
            "466472771_thumb.jpg",
            "copac_rotite_shutterstock_103556276_thumb.jpg",
            "LEMONADE shutterstock_53368357_thumb.jpg",
            "shutterstock_291434_thumb.jpg",
            "shutterstock_5222113_thumb.jpg",
            "shutterstock_10400998_thumb.jpg",
            "shutterstock_14499445_thumb.jpg",
            "shutterstock_17046796_thumb.jpg",
            "shutterstock_21293923_thumb.jpg",
            "shutterstock_22749364_thumb.jpg",
            "shutterstock_26837785_thumb.jpg",
            "shutterstock_34067803_thumb.jpg",
            "shutterstock_35411632_thumb.jpg",
            "shutterstock_39000511_thumb.jpg",
            "shutterstock_39547009_thumb.jpg",
            "shutterstock_40441144_thumb.jpg",
            "shutterstock_41347264_thumb.jpg",
            "shutterstock_43927207_thumb.jpg",
            "shutterstock_44636632_thumb.jpg",
            "shutterstock_47358517_thumb.jpg",
            "shutterstock_49139794_thumb.jpg",
            "shutterstock_51381532_thumb.jpg",
            "shutterstock_53368357_thumb.jpg",
            "shutterstock_53449693_thumb.jpg",
            "shutterstock_60336574_thumb.jpg",
            "shutterstock_63227932_thumb.jpg",
            "shutterstock_64491547_thumb.jpg",
            "shutterstock_65113594_thumb.jpg",
            "shutterstock_69733288_thumb.jpg",
            "shutterstock_70582849_thumb.jpg",
            "shutterstock_72796447_thumb.jpg",
            "shutterstock_76331254_thumb.jpg",
            "shutterstock_85843771_thumb.jpg",
            "shutterstock_87022994_thumb.jpg",
            "shutterstock_87077312_thumb.jpg",
            "shutterstock_88236136_thumb.jpg",
            "shutterstock_89340769_thumb.jpg",
            "shutterstock_90085738_thumb.jpg",
            "shutterstock_91499651_thumb.jpg",
            "shutterstock_92904688_thumb.jpg",
            "shutterstock_92971462_thumb.jpg",
            "shutterstock_93567682_thumb.jpg",
            "shutterstock_94863658_thumb.jpg",
            "shutterstock_97759157_thumb.jpg",
            "shutterstock_98695364_thumb.jpg",
            "shutterstock_99357119_thumb.jpg",
            "shutterstock_103607222_thumb.jpg"
        ];
        var defaultBackgrounds = [
            "83024229.jpg",
            "91762057.jpg",
            "104718223.jpg",
            "136390142.jpg",
            "158723483.jpg",
            "164549582.jpg",
            "450866737.jpg",
            "455071367.jpg",
            "460493577.jpg",
            "466472771.jpg",
            "copac_rotite_shutterstock_103556276.jpg",
            "LEMONADE shutterstock_53368357.jpg",
            "shutterstock_291434.jpg",
            "shutterstock_5222113.jpg",
            "shutterstock_10400998.jpg",
            "shutterstock_14499445.jpg",
            "shutterstock_17046796.jpg",
            "shutterstock_21293923.jpg",
            "shutterstock_22749364.jpg",
            "shutterstock_26837785.jpg",
            "shutterstock_34067803.jpg",
            "shutterstock_35411632.jpg",
            "shutterstock_39000511.jpg",
            "shutterstock_39547009.jpg",
            "shutterstock_40441144.jpg",
            "shutterstock_41347264.jpg",
            "shutterstock_43927207.jpg",
            "shutterstock_44636632.jpg",
            "shutterstock_47358517.jpg",
            "shutterstock_49139794.jpg",
            "shutterstock_51381532.jpg",
            "shutterstock_53368357.jpg",
            "shutterstock_53449693.jpg",
            "shutterstock_60336574.jpg",
            "shutterstock_63227932.jpg",
            "shutterstock_64491547.jpg",
            "shutterstock_65113594.jpg",
            "shutterstock_69733288.jpg",
            "shutterstock_70582849.jpg",
            "shutterstock_72796447.jpg",
            "shutterstock_76331254.jpg",
            "shutterstock_85843771.jpg",
            "shutterstock_87022994.jpg",
            "shutterstock_87077312.jpg",
            "shutterstock_88236136.jpg",
            "shutterstock_89340769.jpg",
            "shutterstock_90085738.jpg",
            "shutterstock_91499651.jpg",
            "shutterstock_92904688.jpg",
            "shutterstock_92971462.jpg",
            "shutterstock_93567682.jpg",
            "shutterstock_94863658.jpg",
            "shutterstock_97759157.jpg",
            "shutterstock_98695364.jpg",
            "shutterstock_99357119.jpg",
            "shutterstock_103607222.jpg",
            "shutterstock_105418751.jpg",
            "shutterstock_105784187.jpg",
            "shutterstock_105990623.jpg",
            "shutterstock_107880392.jpg",
            "shutterstock_108687686.jpg",
            "shutterstock_109012922.jpg",
            "shutterstock_110436902.jpg",
            "shutterstock_113654302.jpg",
            "Sky reflection on Building  99803426.jpg"
        ];
        var logoBackgrounds = {
            "white": {
                "fill": "rgba(255, 255, 255, 0.5)",
                "stroke": "rgba(255, 255, 255, 1)"
            },

            "black": {
                "fill": "rgba(0, 0, 0, 0.5)",
                "stroke": "rgba(0, 0, 0, 1)"
            },

            "transparent": {
                "fill": "rgba(0, 0, 0, 0)",
                "stroke": "rgba(0, 0, 0, 0)"
            }
        };

        var textColors = {
            "white": "#fff",
            "black": "#000"
        };


        this.currentBackground = this.backgroundsPath + defaultBackgrounds[0];

        var gallerySets = [
            "FMCG",
            "Farmacie",
            "IT&C",
            "Telecom",
            "Tabac",
            "Construcții",
            "Turism"
        ];

        var cardNumbers = {
            "black": imagesRoot + "/images/personalizare-carduri/card-number/card-number-black.png",
            "white": imagesRoot + "/images/personalizare-carduri/card-number/card-number-white.png"
        };

        this.defaultBackgroundsBySet = {};

        var x = 0;
        var y = 0;
        defaultThumbnails.forEach(function (item, index) {
            if (x >= 8) {
                x = 0;
                y++;
            }

            if (!self.defaultBackgroundsBySet[gallerySets[y]]) {
                self.defaultBackgroundsBySet[gallerySets[y]] = [];
            }

            self.defaultBackgroundsBySet[gallerySets[y]].push({
                "image": defaultBackgrounds[index],
                "thumbnail": item
            });

            x++;
        });

        this.step = 0;
        this.stepContainer = null;

        this.ready = function () {
            if ($(".personalizare-carduri-blocks").length > 0) {
                this.handleDOM();
                this.handleEvents();
            }
        };

        this.handleDOM = function () {
            this.selectorContainer = $(".personalizare-carduri-blocks");
            this.configuratorContainer = $(".personalizare-carduri-configurator");
            this.completeConfButtons = this.selectorContainer.find("a[data-type=complete]");
            this.logoConfButtons = this.selectorContainer.find("a[data-type=logo]");
            this.backgroundGallery = $("#background-gallery");
            this.step1Form = $("#step-1-form");
            this.step1CropImage = $(".step-1 .crop-image");
            this.nextStepButton = this.configuratorContainer.find(".next-step");
            this.backgroundImageFileInput = $("#background-image-upload");
            this.logoImageFileInput = $("#imagine-logo-field");
            this.logoBackgroundsContainer = $(".choose-logo-background");
            this.logoPreviewContainer = $(".logo-preview");
            this.textColorsContainer = $(".choose-text-color");
            this.cardNameInput = $("input[name=card-nume]");
            this.cardCompanyInput = $("input[name=card-companie]");
            this.cardCIFInput = $("input[name=card-cif]");
            this.previewModal = $("#preview-modal");
            this.previewModalImage = $("#modal-preview-image");
            this.downloadButton = $(".download-button");
        };

        this.handleEvents = function () {
            this.downloadButton.on("click", function(e) {

                e.preventDefault();
            });
            this.completeConfButtons.on("click", function (e) {
                e.preventDefault();
                self.handleCompleteConf(this);
            });

            this.logoConfButtons.on("click", function (e) {
                e.preventDefault();
                self.handleCompleteConf(this);
            });

            this.backgroundGallery.on("change", function() {
                self.changeBackgroundSet($(this).val());
            });

            $("body").on("click", "#step-1-form .image-container", function() {
                self.changeBackground($(this));
            });

            this.backgroundImageFileInput.on("change", function() {
                if (this.files && this.files[0]) {

                    var FR = new FileReader();

                    FR.addEventListener("load", function(e) {
                        self.currentBackground = e.target.result;
                        self.changeBackground();
                    });

                    FR.readAsDataURL( this.files[0] );
                }
            });

            this.logoImageFileInput.on("change", function() {
                if (this.files && this.files[0]) {

                    var FR = new FileReader();

                    FR.addEventListener("load", function(e) {
                        self.logoImage = e.target.result;
                        self.addLogoImage();
                    });

                    FR.readAsDataURL( this.files[0] );
                }
            });

            this.nextStepButton.on("click", function(e) {
                e.preventDefault();
                self.goToNextStep();
            });

            this.cardNameInput.on("keyup", function() {
                self.cardName = $(this).val();
                self.cardNameFabric.setText(self.cardName);
                self.canvas.renderAll();
            });

            this.cardCompanyInput.on("keyup", function() {
                self.cardCompany = $(this).val();
                self.cardCompanyFabric.setText(self.cardCompany);
                self.canvas.renderAll();
            });

            this.cardCIFInput.on("keyup", function() {
                self.cardCIF = $(this).val();
                self.cardCIFFabric.setText(self.cardCIF);
                self.canvas.renderAll();
            });

            this.logoBackgroundsContainer.find(".logo-background .box").on("click", function() {
                var color = $(this).parent().attr("data-color");
                self.logoBackground = color;

                self.changeLogoBackground();
            });

            this.textColorsContainer.find(".text-color .box").on("click", function() {
                var color = $(this).parent().attr("data-color");
                self.textColor = color;
                self.currentCardNumber = color;

                self.changeTextColor();
            });

            this.previewModal.on("shown.bs.modal", function() {
                var img = self.canvas.toDataURL();

                self.previewModalImage.attr("src", img);
            })
        };

        this.handleCompleteConf = function (button) {
            this.step = 1;
            this.stepContainer = $(".step-" + this.step);
            this.selectorContainer.hide();
            this.configuratorContainer.show();
            this.stepContainer.css({"display": "flex"});
            this.stepContainer.focus();
            this.drawSteps(this.step);
        };

        this.goToNextStep = function () {
            this.stepContainer.hide();
            var oldCanvas = null
            if (this.canvas) {
                oldCanvas = $(".step-" + (this.step) + " .preview-image .canvas-container");
            }
            this.step++;
            this.stepContainer = $(".step-" + this.step);
            this.stepContainer.css({"display": "flex"});
            if (oldCanvas) {
                $(".step-"+(this.step)+" .preview-image").html("").append(oldCanvas);
            }
            this.drawSteps(this.step);
        };

        this.goToPrevStep = function () {
            this.stepContainer.hide();
            var oldCanvas = null
            if (this.canvas) {
                oldCanvas = $(".step-" + (this.step) + " .preview-image .canvas-container");
            }
            this.step--;
            this.stepContainer = $(".step-" + this.step);
            this.stepContainer.css({"display": "flex"});
            if (oldCanvas) {
                $(".step-"+(this.step)+" .preview-image").html("").append(oldCanvas);
            }
            this.drawSteps(this.step);
        };

        this.drawSteps = function(step) {
            var funcName = "drawStep" + step;

            if (this[funcName]) {
                this[funcName]();
            }
        };

        this.drawStep1 = function() {
            this.backgroundGallery.find("option").remove();
            this.step1Form.find(".image-container").remove();

            for (var set in this.defaultBackgroundsBySet) {
                $("<option>")
                    .attr("value", set)
                    .text(set)
                    .appendTo(this.backgroundGallery)
                ;
            }

            this.backgroundGallery.trigger("change");

        };

        this.drawStep2 = function() {
            //this.changeBackground();
            this.logoBackgroundsContainer.find(".white-bg .box").focus();
            this.addLogoBackground();
        };

        this.changeBackgroundSet = function(setName) {
            this.step1Form.find(".image-container").remove();
            var set = this.defaultBackgroundsBySet[setName];
            var thumbnailsContainer = this.step1Form.find(".form-images");
            var container = null;
            if (set) {
                for (var image in set) {
                    var container = $("<div class='image-container'>");
                    var img = $("<img width='81' height='51'>").attr("src", this.thumbnailsPath + set[image].thumbnail);
                    container.attr("data-background", this.backgroundsPath + set[image].image);
                    img.appendTo(container);
                    container.appendTo(thumbnailsContainer);
                }
            }

            this.step1Form.find(".image-container").first().trigger("click");

        };

        this.changeBackground = function(element) {
            if (this.cropper) {
                this.cropper.destroy();
            }
            if (element) {
                element.siblings(".selected").removeClass("selected");
                element.addClass("selected");
                this.currentBackground = element.attr("data-background");
            }

            var img2 = $("<img>").attr('src', this.currentBackground);

            this.step1CropImage.find("img").remove();
            this.step1CropImage.append(img2);

            this.step1CropImage.find("img").Jcrop({
                onSelect: this.handleBackgroundSelect.bind(this),
                aspectRatio: this.cardWidth/this.cardHeight,
                trueSize: [this.cardWidth, this.cardHeight],
                boxWidth: this.cardWidth,
                setSelect: [ 0, 0, this.cardWidth, this.cardHeight ]
            }, function() {
                self.cropper = this;
            });

            this.drawCanvas();
        };

        this.handleBackgroundSelect = function(coords) {
            var origW = 328;
            var origH = 206;
            var propW = origW / coords.w;
            var propH = origH / coords.h;

            self.currentBackgroundFabric.scaleToWidth(origW * propW);
            self.currentBackgroundFabric.setTop(-(coords.y*propW));
            self.currentBackgroundFabric.setLeft(-(coords.x*propW));
            self.canvas.renderAll();
        };

        this.drawCanvas = function() {
            var container = $(".step-"+this.step+" .preview-image");
            if (!this.canvas) {
                var canvas = $("<canvas>");

                canvas
                    .css({
                        "width": this.cardWidth,
                        "height": this.cardHeight
                    })
                    .attr("width", this.cardWidth)
                    .attr("height", this.cardHeight)
                    .attr("id", "card-canvas");


                container.html("");
                canvas.appendTo(container);

                this.canvas = new fabric.Canvas('card-canvas', {
                    width: this.cardWidth,
                    height: this.cardHeight,
                    controlsAboveOverlay: true
                });

                this.canvas.on("object:moving", this.handleMovingElement);
                this.canvas.on("object:scaling", this.handleScalingElement);

            }


            if (this.currentBackgroundFabric) {
                this.currentBackgroundFabric.remove();
                this.currentBackgroundFabric = null;
            }

            fabric.Image.fromURL(this.currentBackground, function (elt, options) {
                elt.set({
                    selectable: false,
                    lockRotation: true,
                    hasControls: false,
                    lockUniScaling: true,
                    centeredScaling: true,
                    hasBorders: false,
                    hasRotatingPoint: false,
                    originX: "left",
                    originY: "top",
                    top: 0,
                    left: 0,
                    evented: false
                });

                elt.scaleToWidth(self.cardWidth);
                self.currentBackgroundFabric = elt;
                self.canvas.add(elt);
                elt.sendToBack();
            });

            if (this.currentCardNumberFabric) {
                this.currentCardNumberFabric.remove();
                this.currentCardNumberFabric = null;
            }


            var cardNumberImage = cardNumbers[this.currentCardNumber];

            fabric.Image.fromURL(cardNumberImage, function (elt, options) {
                elt.set({
                    selectable: false,
                    lockRotation: true,
                    hasControls: false,
                    lockUniScaling: true,
                    centeredScaling: true,
                    hasBorders: false,
                    hasRotatingPoint: false,
                    originX: "left",
                    originY: "top",
                    evented: false,
                    top: 109,
                    left: 30
                });

                self.currentCardNumberFabric = elt;
                self.canvas.add(elt);
                elt.bringToFront();
            });

            if (this.chipImageFabric) {
                this.chipImageFabric.remove();
                this.chipImageFabric = null;
            }

            fabric.Image.fromURL(this.chipImage, function (elt, options) {
                elt.set(self.notEditable({
                    top: 67,
                    left: 32
                }));

                self.chipImageFabric = elt;
                self.canvas.add(elt);
                elt.bringToFront();
            });

            if (this.stampImageFabric) {
                this.stampImageFabric.remove();
                this.stampImageFabric = null;
            }

            fabric.Image.fromURL(this.stampImage, function (elt, options) {
                elt.set(self.notEditable({
                    top: 15,
                    left: 170
                }));

                self.stampImageFabric = elt;
                self.canvas.add(elt);
                elt.bringToFront();
            });


            if (this.cardNameFabric) {
                this.cardNameFabric.remove();
                this.cardNameFabric = null;
            }

            this.cardNameFabric = new fabric.Text(this.cardName, this.notEditable({
                fontFamily: 'OstrichSans-Black',
                fill: textColors[self.textColor],
                height: 16,
                fontSize: 15,
                lineHeight: 1,
                left: 30,
                top: 150
            }));

            this.canvas.add(self.cardNameFabric);

            if (this.cardCompanyFabric) {
                this.cardCompanyFabric.remove();
                this.cardCompanyFabric = null;
            }

            this.cardCompanyFabric = new fabric.Text(this.cardCompany, this.notEditable({
                fontFamily: 'OstrichSans-Black',
                fill: textColors[self.textColor],
                height: 16,
                fontSize: 15,
                lineHeight: 1,
                left: 30,
                top: 165
            }));

            this.canvas.add(this.cardCompanyFabric);

            if (this.cardCIFFabric) {
                this.cardCIFFabric.remove();
                this.cardCIFFabric = null;
            }

            this.cardCIFFabric = new fabric.Text(this.cardCIF, this.notEditable({
                fontFamily: 'OstrichSans-Black',
                fill: textColors[self.textColor],
                height: 16,
                fontSize: 15,
                lineHeight: 1,
                left: 30,
                top: 180
            }));

            this.canvas.add(self.cardCIFFabric);


            this.canvas.renderAll();
        };

        this.addLogoBackground = function() {
            if (this.logoBackgroundFabric) {
                this.logoBackgroundFabric.remove();
                this.logoBackgroundFabric = null;
            }

            this.logoBackgroundFabric = new fabric.Rect(this.notEditable({
                strokeWidth: 1,
                hasBorder: true,
                width: 126,
                height: 38,
                top: 10,
                left: 10
            }));

            this.canvas.add(this.logoBackgroundFabric);
            this.canvas.renderAll();

            this.changeLogoBackground();
        };

        this.changeLogoBackground = function() {
            if (!this.logoBackgroundFabric) {
                this.addLogoBackground();
            }

            var props = logoBackgrounds[this.logoBackground];
            this.logoBackgroundFabric.setFill(props.fill);
            this.logoBackgroundFabric.setStroke(props.stroke);

            this.canvas.renderAll();
        };

        this.addLogoImage = function() {
            if (self.logoImageFabric) {
                self.logoImageFabric.remove();
                self.logoImageFabric = null;
            }

            if (this.logoPreviewContainer.find("img").length > 0) {
                this.logoPreviewContainer.find("img").remove();
            }

            var img = $("<img>");
            img.attr("src", this.logoImage);

            img.appendTo(this.logoPreviewContainer);

            fabric.Image.fromURL(this.logoImage, function (elt, options) {
                elt.set({
                    top: 11,
                    left: 11,
                    lockUniScaling: true,
                    lockRotation: true,
                    hasControls: false
                });


                self.logoImageFabric = elt;
                elt.scaleToHeight(36);

                if (elt.getWidth() > 124) {
                    elt.scaleToWidth(124);
                }
                self.canvas.add(elt);
                elt.bringToFront();
                self.canvas.renderAll();
            });
        };

        this.changeTextColor = function() {
            this.cardNameFabric.setFill(textColors[this.textColor]);
            this.cardCompanyFabric.setFill(textColors[this.textColor]);
            this.cardCIFFabric.setFill(textColors[this.textColor]);

            if (this.currentCardNumberFabric) {
                this.currentCardNumberFabric.remove();
                this.currentCardNumberFabric = null;
            }

            var cardNumberImage = cardNumbers[this.currentCardNumber];
            fabric.Image.fromURL(cardNumberImage, function (elt, options) {
                elt.set(self.notEditable({
                    top: 109,
                    left: 30
                }));

                self.currentCardNumberFabric = elt;
                self.canvas.add(elt);
                elt.bringToFront();
            });

            this.canvas.renderAll();
        };

        // Closure
        this.handleMovingElement = function(event) {
            var elt = event.target;
            //width: 126,
            //height: 38,
            if (elt === self.logoImageFabric) {
                var top = elt.getTop();
                var left = elt.getLeft();
                var width = elt.getWidth();
                var height = elt.getHeight();

                if (top <= 11) {
                    elt.setTop(11);
                } else if (top + height >= 48) {
                    elt.setTop(48 - height);
                }

                if (left <= 11) {
                    elt.setLeft(11);
                } else if (left + width >= 136) {
                    elt.setLeft(136 - width);
                }
            }
        };

        // Closure
        this.handleScalingElement = function(event) {
            var elt = event.target;
            //width: 126,
            //height: 38,
            if (elt === self.logoImageFabric) {
                var top = elt.getTop();
                var left = elt.getLeft();
                var width = elt.getWidth();
                var height = elt.getHeight();

                if (top + 11 + height > 48) {
                    elt.scaleToHeight(top + 11 - height);
                }

                if (left-11 + width > 127) {
                    elt.scaleToWidth(left-11 + width)
                }
            }
        };

        this.notEditable = function(extra) {
            return $.extend({
                selectable: false,
                lockRotation: true,
                hasControls: false,
                lockUniScaling: true,
                centeredScaling: true,
                hasBorders: false,
                hasRotatingPoint: false,
                originX: "left",
                originY: "top",
                evented: false
            }, extra);
        };
    };


    personalizareCarduriHandler = new PersonalizareCarduriHandler();

    $(document).ready(function () {
        personalizareCarduriHandler.ready();
    });
})(jQuery);
var personsaHandler;

(function ($) {
    "use strict";
    var PersonsaHandler = function () {
        var self = this;
        this.daysString = "zile";
        this.highlightedDates = [
            {
                "tooltip": "Anul nou",
                "date": "01 Jan 2018"
            },
            {
                "tooltip": "A doua zi de Anul nou",
                "date": "02 Jan 2018"
            },
            {
                "tooltip": "Ziua Unirii",
                "date": "24 Jan 2018"
            },
            {
                "tooltip": "Prima zi de Paști",
                "date": "08 Apr 2018"
            },
            {
                "tooltip": "A doua zi de Paști",
                "date": "09 Apr 2018"
            },
            {
                "tooltip": "Ziua Muncii",
                "date": "1 May 2018"
            },
            {
                "tooltip": "Prima zi de Rusalii",
                "date": "27 May 2018"
            },
            {
                "tooltip": "A doua zi de Rusalii",
                "date": "28 May 2018"
            },
            {
                "tooltip": "Ziua Copilului",
                "date": "01 Jun 2018"
            },
            {
                "tooltip": "Adormirea Maicii Domnului",
                "date": "15 Aug 2018"
            },
            {
                "tooltip": "Sfântul Apostol Andrei",
                "date": "30 Nov 2018"
            },
            {
                "tooltip": "Ziua Naţională a României",
                "date": "01 Dec 2018"
            },
            {
                "tooltip": "Prima zi de Crăciun",
                "date": "25 Dec 2018"
            },
            {
                "tooltip": "A doua zi de Crăciun",
                "date": "26 Dec 2018"
            }];
        this.workingDaysByMonth = [];

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.calendarBlock = $('.calendar-block');
            this.pagePersonas = $('.personas');
        };

        this.handleEvents = function () {

            if (this.pagePersonas.length > 0) {
                var startingYear = 2018;
                var allHolidays = {};
                var activeMonth = new Date().getMonth();
                if (activeMonth === 0) {
                    activeMonth = activeMonth + 1;
                }
                this.highlightedDates.forEach(function (item, index) {
                    var date = new Date(item.date);
                    allHolidays[date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate()] = 1;
                });

                self.calendarBlock.calendar({
                    startYear: startingYear,
                    displayHeader: false,
                    language: 'ro',
                    weekStart: 1,
                    customDayRenderer: function (element, date) {
                        var day = date.getDay();
                        var currentMonth = date.getMonth();
                        var attrDate = date.getFullYear() + "-" + (currentMonth + 1) + "-" + date.getDate();

                        if (!((day === 6) || (day === 0)) && !(allHolidays[attrDate])) {
                            if (!self.workingDaysByMonth[currentMonth]) {
                                self.workingDaysByMonth[currentMonth] = 0;
                            }

                            self.workingDaysByMonth[currentMonth]++;
                        }
                        element.attr("id", attrDate);
                    },
                    renderEnd: function () {
                        $('body').find('.months-container').slick({
                            dots: false,
                            infinite: false,
                            adaptiveHeight: true,
                            arrows: true,
                            slidesToShow: 3,
                            slidesToScroll: 1,
                            initialSlide: activeMonth - 1,
                            responsive: [
                                {
                                    breakpoint: 1200,
                                    settings: {
                                        slidesToShow: 2,
                                        slidesToScroll: 1
                                    }
                                },
                                {
                                    breakpoint: 768,
                                    settings: {
                                        slidesToShow: 1,
                                        slidesToScroll: 1
                                    }
                                }
                            ]
                        });
                    }
                });

                this.highlightedDates.forEach(function (item, index) {
                    var date = new Date(item.date);
                    var elementId = "#" + date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
                    var element = $(elementId).attr("title", item.tooltip).addClass("active");
                    element.tooltip();
                });
                self.calendarBlock.find('.month-container').find(".month").each(function (index) {
                    var currentMonth = $(this);
                    var text = self.workingDaysByMonth[index] + " " + self.daysString;
                    var element = $("<span>").text(text);
                    currentMonth.parent().attr('data-month-number', index + 1);
                    currentMonth.append(element);
                });
            }
        }
    };

    personsaHandler = new PersonsaHandler();

    $(document).ready(function () {
        personsaHandler.ready();
    });
})(jQuery);

;(function ($) {
    $.fn.calendar.dates['ro'] = {
        days: ["Duminica", "Luni", "Marti", "Miercuri", "Joi", "Vineri", "Sambata", "Duminica"],
        daysShort: ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sam", "Dum"],
        daysMin: ["D", "L", "M", "M", "J", "V", "S", "D"],
        months: ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"],
        monthsShort: ["Ian", "Feb", "Mar", "Apr", "Mai", "Iun", "Iul", "Aug", "Sep", "Oct", "Noi", "Dec"],
        weekShort: 'S',
        weekStart: 1
    };
}(jQuery));

;(function ($) {
    $.fn.calendar.dates['en'] = {
        days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        daysMin: ["S", "M", "T", "W", "T", "F", "S", "S"],
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        weekShort: 'W',
        weekStart: 1
    };
}(jQuery));

var portalHrHandler;

(function ($) {
    'use strict';
    var PortalHrHandler = function () {
        var self = this;
        this.jobsFounded = false;
        this.jobTpl = '<div class="panel jobs">\n    <div class="jobs__heading">\n       <p> {{jobName}}</p>\n        <a href="#">{{jobLocation}}</a>\n    </div>\n</div>';
        this.jobsArray = [];
        this.whereWeWorkPage = $('.where-we-work');

        var tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        var firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        var player;

        var tag2 = document.createElement('script');
        // tag2.src = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyASqXlvB8ju9BC95gfeAfONw1CMYcl-qzo'; // Edenred API Key
        tag2.src = "https://maps.googleapis.com/maps/api/js?key=AIzaSyCojHau1J_Ek9Lohz9Ekg-O3aKlq7Da78I"; // localhost API Key
        tag2.defer = true;
        tag2.type = 'text/javascript';
        var firstScriptTag2 = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag2, firstScriptTag2);
        var map;
        var secondMap;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
            if (this.whereWeWorkPage.length !== 0) {
                setTimeout(function () {
                    self.iniMap();
                }, 400);
            }
        };

        this.handleDOM = function () {
            // Pages
            this.hrPage = $('.portal-hr');
            this.homepage = this.hrPage.find('.homepage');
            this.benefitsPage = this.hrPage.find('.benefits');
            this.ourValuesPage = this.hrPage.find('.our-values');
            this.teamPage = this.hrPage.find('.team');
            this.rightJobsPage = this.hrPage.find('.right-jobs');
            this.questionsPage = this.hrPage.find('.questions');
            // Menu items
            this.menuItemRightJob = $('.hr-rightjob');
            this.menuItemBenefits = $('.hr-benefits');
            this.menuItemTeam = $('.hr-team');
            this.menuItemWhereWeWork = $('.hr-wherewework');
            this.menuItemValues = $('.hr-values');
            this.menuItemFaq = $('.hr-faq');
            // Common
            this.burger = this.hrPage.find('.burger a');
            this.testimonials = this.hrPage.find('.testimonials');
            this.goToSection = this.hrPage.find('.go-to');
            this.playVideoBtn = this.hrPage.find('.play');
            this.shoMoreBtn = this.hrPage.find('.show-more');
            // Slider
            this.homepageSlider = this.homepage.find('.slider');
            // Carousels
            this.galleryCarousel = this.hrPage.find('.gallery__carousel');
            this.benefitsCarousel = this.benefitsPage.find('.benefits__carousel');
            this.ourValuesCarousel = this.ourValuesPage.find('.our-values__carousel');
            this.teamCarousel = this.teamPage.find('.team__carousel');
            this.rightJobsCarousel = this.rightJobsPage.find('.right-jobs__carousel');
            // Forms
            this.homepageForm = this.homepage.find('#homepageSearch');
            this.jobsSearch = this.rightJobsPage.find('#jobsSearch');
            // Modal for images
            this.imageModal = this.hrPage.find('#imageModal');
            this.closeModal = this.hrPage.find('.close-modal');
            this.openModal = this.galleryCarousel.find('a');
            // Jobs list
            this.jobsList = this.rightJobsPage.find('.jobs-group');
        };

        this.handleEvents = function () {
            // Init homepage slider
            if (this.homepage.length !== 0) {
                this.homepageSlider.slick({
                    infinite: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: true,
                    arrows: true,
                    prevArrow: '<div class="slick-prev"><img src="images/portal-hr/arrow-red.png" alt="arrow" width="51" height="97"></div>',
                    nextArrow: '<div class="slick-next"><img src="images/portal-hr/arrow-red.png" alt="arrow" width="51" height="97"></div>',
                });
            }

            // Init carousel on Benefits page
            if (this.benefitsPage.length !== 0) {
                this.menuItemBenefits.addClass('active');

                this.benefitsCarousel.slick({
                    infinite: false,
                    slidesToShow: 5,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: true,
                    prevArrow: '<div class="slick-prev"><img src="images/portal-hr/arrow-red.png" alt="arrow" width="25" height="45"></div>',
                    nextArrow: '<div class="slick-next"><img src="images/portal-hr/arrow-red.png" alt="arrow" width="25" height="45"></div>',
                    responsive: [
                        {
                            breakpoint: 991,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 576,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });
            }

            // Init carousel on Our values page
            if (this.ourValuesPage.length !== 0) {
                this.menuItemValues.addClass('active');

                this.ourValuesCarousel.slick({
                    infinite: false,
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: true,
                    prevArrow: '<div class="slick-prev"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    nextArrow: '<div class="slick-next"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    responsive: [
                        {
                            breakpoint: 1199,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 576,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });
            }

            // Init carousel on Team page
            if (this.teamPage.length !== 0) {
                this.menuItemTeam.addClass('active');

                this.teamCarousel.slick({
                    infinite: false,
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: true,
                    prevArrow: '<div class="slick-prev"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    nextArrow: '<div class="slick-next"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    responsive: [
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 576,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });
            }

            // Init carousel on Right jobs page
            if (this.rightJobsPage.length !== 0) {
                this.menuItemRightJob.addClass('active');

                this.rightJobsCarousel.slick({
                    infinite: false,
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: true,
                    prevArrow: '<div class="slick-prev"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    nextArrow: '<div class="slick-next"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    responsive: [
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 576,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });

                self.ajaxCall();

                /**
                 *
                 * If localstorage is not null -> set input value equal with saved value
                 * clear localstorage
                 * Else get values from ajaxCall
                 */
                setTimeout(function () {
                    if (localStorage.getItem("savedInputValue") !== null) {
                        var savedValue = JSON.parse(localStorage.getItem('savedInputValue'));
                        var input = self.jobsSearch.find('input[name="search"]').val(savedValue);

                        self.searchJob(input.val());

                        localStorage.removeItem("savedInputValue");
                    }
                }, 400);
            }

            if (this.questionsPage.length !== 0) {
                this.menuItemFaq.addClass('active');

                var firstPanel = this.questionsPage.find('.panel.question').first();
                var firstPanelHead = firstPanel.find('a');
                var firstPanelContent = firstPanel.find('.panel-collapse');
                firstPanelHead.removeClass('collapsed');
                firstPanelHead.attr('aria-expanded', true);
                firstPanelContent.addClass('in');
            }

            if (this.whereWeWorkPage.length !== 0) {
                this.menuItemWhereWeWork.addClass('active');
            }

            if (this.hrPage.length !== 0) {
                this.setBg();
                this.setClassColor();

                // Get image and insert it inside the modal
                // this.openModal.on('click tap', function (e) {
                //     e.preventDefault();
                //     var imgSrc = $(this).attr('data-image');
                //     var modalContent = self.imageModal.find('.content');
                //
                //     modalContent.html("");
                //     modalContent.append('<img src="' + imgSrc + '" alt="image"/>');
                //     self.imageModal.show();
                // });

                // On click (x) close modal
                this.closeModal.on('click tap', function () {
                    self.imageModal.hide();
                });

                // Smooth scroll to section
                this.goToSection.on('click tap', function (e) {
                    e.preventDefault();

                    $('html, body').animate({
                        scrollTop: $($(this).attr("href")).offset().top - 125
                    }, 800);
                });

                /**
                 *  On button click:
                 *  - remove class expanded for all texts,
                 *  - then add class expanded to targeted text
                 */
                this.shoMoreBtn.on('click tap', function (e) {
                    e.preventDefault();
                    var text = $(this).parents().siblings('.text-wrapper');

                    $('.text-wrapper').removeClass('expanded');
                    text.addClass('expanded');
                    self.shoMoreBtn.removeClass('d-none');
                    $(this).addClass('d-none');
                });

                // Show less text on click outside of it
                $('body').on('click tap', function (event) {
                    if (!$(event.target).closest('.text-wrapper').length && !$(event.target).is('.show-more')) {
                        $('.text-wrapper').removeClass('expanded');
                        self.shoMoreBtn.removeClass('d-none');
                    }
                });

                // Mobile Menu / Burger event
                this.burger.on('click tap', function (e) {
                    e.preventDefault();
                    $(this).parents('.header__menu').toggleClass('active');
                });

                // On play button click play video
                this.playVideoBtn.on("click tap", function (e) {
                    e.preventDefault();
                    self.drawVideo($(this));
                });

                // Init gallery carousel
                this.galleryCarousel.slick({
                    infinite: false,
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: true,
                    prevArrow: '<div class="slick-prev"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    nextArrow: '<div class="slick-next"><img src="images/portal-hr/arrow-white.png" alt="arrow" width="25" height="45"></div>',
                    responsive: [
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1
                            }
                        },
                        {
                            breakpoint: 576,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]
                });

                /**
                 * On form submit:
                 * - save input value to localstorage
                 * - redirect user to jobs page
                 * - save section ID to localstorage
                 */
                this.homepageForm.on('submit', function (e) {
                    e.preventDefault();

                    var inputValue = $(this).find('input[name="search"]').val();
                    var locationId = '#jobsAccordion';

                    localStorage.setItem('savedInputValue', JSON.stringify(inputValue));
                    window.location.pathname = '/portal-hr-right-jobs.html';
                    localStorage.setItem('location', JSON.stringify(locationId));
                });

                // If localStorage is not null -> smooth scroll to section and clear localStorage
                setTimeout(function () {
                    if (localStorage.getItem("location") !== null) {
                        var locationId = JSON.parse(localStorage.getItem('location'));

                        $('html, body').animate({
                            scrollTop: $(locationId).offset().top
                        }, 800);

                        localStorage.removeItem("location");
                    }
                }, 400);

                // On form submit: draw jobs that match input value
                this.jobsSearch.on('submit', function (e) {
                    e.preventDefault();
                    var inputValue = $(this).find('input[name="search"]').val();

                    self.searchJob(inputValue);
                });
            }
        };

        /**
         * Search by job title and display the result
         * If no result are founded display message
         * @param value
         */
        this.searchJob = function (value) {
            this.jobsFounded = false;
            this.jobsList.html("");
            $.each(this.jobsArray, function (index, item) {
                if (item.title.toLowerCase().indexOf(value.toLowerCase()) !== -1) {
                    self.jobsFounded = true;
                    self.jobTemplate(index, item);
                }
            });

            if (!this.jobsFounded) {
                this.jobsList.append('<h2>Nu au fost găsite rezultate!</h2>');
            }
        };

        // Template for jobs display
        this.jobTemplate = function (index, item) {
            var jobName = item.title;
            var jobLocation = item.job_location;

            var newJobTpl = this.jobTpl
                .replace('{{id}}', index)
                .replace('{{id}}', index)
                .replace('{{id}}', index)
                .replace('{{id}}', index)
                .replace('{{jobName}}', jobName)
                .replace('{{jobLocation}}', jobLocation)
                .replace('{{id}}', index);

            this.jobsList.append($(newJobTpl));
        };

        // Get jobs using ajax from API
        this.ajaxCall = function () {
            $.ajax({
                method: "GET",
                url: "../images/portal-hr/jobs.json",
                dataType: 'json',
                cache: false,
                success: function (response) {
                    self.jobsList.html("");
                    $.each(response, function (index, item) {
                        self.jobTemplate(index, item);
                    });

                    self.jobsArray = response;
                }
            });
        };

        // Init google map
        this.iniMap = function () {
            var myPosition = {lat: 44.4165367, lng: 26.0990252};
            var mySecondPosition = {lat: 44.4165367, lng: 26.0990252};

            map = new google.maps.Map(document.getElementById("map"), {
                zoom: 17,
                center: myPosition
            });

            secondMap = new google.maps.Map(document.getElementById("secondMap"), {
                zoom: 17,
                center: mySecondPosition
            });


            var marker = new google.maps.Marker({
                position: myPosition,
                map: map,
                icon: 'images/portal-hr/map-pin.png'
            });

            var secondMarker = new google.maps.Marker({
                position: mySecondPosition,
                map: secondMap,
                icon: 'images/portal-hr/map-pin.png'
            });
        };

        /**
         * Set background image
         *  - if attribute data-image-src is not null or undefined
         */
        this.setBg = function () {
            $('*[data-image-src]').each(function () {
                var imgSrc = $(this).attr('data-image-src');
                if (imgSrc) {
                    $(this).css({
                        'background': 'url(' + imgSrc + ') no-repeat center center/cover'
                    });
                }
            });
        };

        /**
         * Set class by data-color attribute
         * - if attribute data-color is not null or undefined
         */
        this.setClassColor = function () {
            $('*[data-color]').each(function () {
                var colorClass = $(this).attr('data-color');
                if (colorClass) {
                    $(this).addClass(colorClass);
                }
            });
        };

        // Youtube video player init
        this.onYouTubeIframeAPIReady = function (videoId, playerId) {
            player = new YT.Player(playerId, {
                width: '100%',
                height: 'auto',
                videoId: videoId,
                playerVars: {'autoplay': 0, rel: 0, showinfo: 0},
                host: 'https://www.youtube.com',
                events: {
                    'onReady': onPlayerReady
                }
            });
        };

        // Autoplay video function
        function onPlayerReady(event) {
            event.target.playVideo();
        }

        // Draw iframe for youtube embeded video
        this.drawVideo = function (element) {
            var videoId = element.attr('data-video-id');
            var playerId = element.attr('data-player-id');

            element.parents('.item').append('<div id="' + playerId + '"></div>');
            element.fadeOut();

            this.onYouTubeIframeAPIReady(videoId, playerId);
        };
    };

    portalHrHandler = new PortalHrHandler();

    $(document).ready(function () {
        portalHrHandler.ready();
    });
})(jQuery);

var productsHandler;

(function ($) {
    "use strict";
    var ProductsHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.productPage = $('.product');
            this.productsSlider = this.productPage.find('.product__slider').find('.content').first();
        };

        this.handleEvents = function () {
            if (this.productsSlider.length !== 0) {
                this.productsSlider.slick({
                    dots: false,
                    infinite: false,
                    arrows: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    mobileFirst: true,
                    responsive: [
                        {
                            breakpoint: 767,
                            settings: {
                                slidesToShow: 2
                            }
                        },
                        {
                            breakpoint: 1199,
                            settings: {
                                slidesToShow: 3
                            }
                        }
                    ]
                });
            }
        };
    };

    productsHandler = new ProductsHandler();

    $(document).ready(function () {
        productsHandler.ready();
    });
})(jQuery);
var programRecomandariHandler;

(function ($) {
    "use strict";
    var ProgramRecomandariHandler = function () {
        var self = this;

        this.dcrTipsyFormHTML = '<div><p>Text pentru Date companie recomandată</p></div>';
        this.ddtTipsyFormHTML = '<div><p>Text pentru Date despre tine </p></div>';

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.programRecomandariPage = $('.program-recomandari');
            this.goToSectionElt = this.programRecomandariPage.find('.go-to-section');
            this.solutionsSlider = this.programRecomandariPage.find('.slider').first();
            this.dcrTipsyForm = this.programRecomandariPage.find('.dcr-tipsy-form').first();
            this.ddtTipsyForm = this.programRecomandariPage.find('.ddt-tipsy-form').first();
        };

        this.handleEvents = function () {
            if (this.programRecomandariPage.length != 0) {

                this.goToSectionElt.each(function (index,item) {
                    $(item).on('click tap', function (e) {
                        e.preventDefault();
                        var target = $(this).attr('href');
                        self.goToSection(target);
                    })
                });

                this.solutionsSlider.slick({
                    infinite: true,
                    dots: true,
                    adaptiveHeight: true,
                    speed: 500
                });

                // Init all form tooltips
                this.drawTooltip(this.dcrTipsyForm,this.dcrTipsyFormHTML,'dcrTipsyForm');
                this.drawTooltip(this.ddtTipsyForm,this.ddtTipsyFormHTML,'ddtTipsyForm');
            }
        };

        /**
         * Function to draw a tooltip component
         * @param element - target DOM element
         * @param elementHtml - the HTML displayed in tooltip
         * @param elementId
         */
        this.drawTooltip = function (element, elementHtml, elementId) {
            if (element.length != 0) {
                element.tipsy( {
                    aria: false,
                    className: null,
                    id: elementId,
                    delayIn: 0,
                    delayOut: 0,
                    fade: false,
                    fadeInTime: 400,
                    fadeOutTime: 400,
                    shadow: false,
                    shadowBlur: 8,
                    shadowOpacity: 1,
                    shadowSpread: 0,
                    fallback: '',
                    gravity: 'n',
                    html: true,
                    live: false,
                    offset: 5,
                    offsetLeft: -140,
                    offsetTop: 10,
                    opacity: 1,
                    title: function () {
                        return elementHtml;
                    },
                    trigger: 'interactive',
                    theme: ''
                });
            }
        };

        /**
         * Function to go to target section/element from DOM
         * @param target
         */
        this.goToSection = function (target) {
            $("html, body").animate({
                scrollTop: $(target).offset().top - 25
            }, 1000);
        };
    };

    programRecomandariHandler = new ProgramRecomandariHandler();

    $(document).ready(function () {
        programRecomandariHandler.ready();
    });
})(jQuery);
var promotionsHandler;

(function ($) {
    "use strict";
    var PromotionsHandler = function () {
        var self = this;
        this.mapTpl =
            '<div class="map-content">' +
            '<div class="wrapper google-map">' +
            '<img src="https://via.placeholder.com/300x150" alt="" width="300" height="150">' +
            '</div>' +
            '<div class="wrapper google-text">' +
            '<h3>{adresa}</h3>' +
            '<p>{detalii}</p>' +
            '</div>' +
            '</div>';

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.windowWidth = $(window).width();
            this.promotionsContent = $('.promotions-content');
            this.tabContent = this.promotionsContent.find('.tab-content');
            this.ulImages = this.tabContent.find('ul');
            this.tabSelector = $('#tabSelector');
        };

        /*this.drawMapHolder = function (adresa, detalii) {
         var parsedTpl = this.mapTpl
         .replace("{adresa}", adresa)
         .replace("{detalii}", detalii);

         var container = $(parsedTpl);
         };*/

        this.handleEvents = function () {

            /*$(window).on("resize", function () {
             var windowWidth = $(window).width();

             if (windowWidth < 769) {
             self.ulImages.find('li').css({
             width: self.tabContent.width()
             });
             } else {
             self.ulImages.find('li').attr("style", " ");
             self.ulImages.find('li').prop("style", " ");
             }
             });
             $(window).on("load", function () {
             var windowWidth = $(window).width();

             if (windowWidth < 769) {
             self.ulImages.find('li').css({
             width: self.tabContent.width()
             });
             } else {
             self.ulImages.find('li').attr("style", " ");
             self.ulImages.find('li').prop("style", " ");
             }
             });*/

            if (self.tabSelector) {
                self.tabSelector.on('change', function () {
                    $('.form-tabs li a').eq($(this).val()).tab('show');
                });
            }

            if (self.ulImages) {

                if (self.windowWidth < 768) {
                    self.ulImages.mCustomScrollbar({
                        axis: "x",
                        theme: "dark-thin",
                        autoExpandScrollbar: true,
                        // snapAmount: self.tabContent.width(),
                        advanced: {autoExpandHorizontalScroll: true},
                        scrollButtons: {enable: false}
                    });
                }

                self.ulImages.find('li').each(function () {
                    var li = $(this);
                    li.on('click', function () {
                        $(this).siblings().removeClass('active');
                        $(this).addClass('active');
                    });
                });
            }

        };
    };

    promotionsHandler = new PromotionsHandler();

    $(document).ready(function () {
        promotionsHandler.ready();
    });
})(jQuery);
/*! rangeslider.js - v2.3.0 | (c) 2016 @andreruffert | MIT license | https://github.com/andreruffert/rangeslider.js */
!function(a){"use strict";"function"==typeof define&&define.amd?define(["jquery"],a):"object"==typeof exports?module.exports=a(require("jquery")):a(jQuery)}(function(a){"use strict";function b(){var a=document.createElement("input");return a.setAttribute("type","range"),"text"!==a.type}function c(a,b){var c=Array.prototype.slice.call(arguments,2);return setTimeout(function(){return a.apply(null,c)},b)}function d(a,b){return b=b||100,function(){if(!a.debouncing){var c=Array.prototype.slice.apply(arguments);a.lastReturnVal=a.apply(window,c),a.debouncing=!0}return clearTimeout(a.debounceTimeout),a.debounceTimeout=setTimeout(function(){a.debouncing=!1},b),a.lastReturnVal}}function e(a){return a&&(0===a.offsetWidth||0===a.offsetHeight||a.open===!1)}function f(a){for(var b=[],c=a.parentNode;e(c);)b.push(c),c=c.parentNode;return b}function g(a,b){function c(a){"undefined"!=typeof a.open&&(a.open=!a.open)}var d=f(a),e=d.length,g=[],h=a[b];if(e){for(var i=0;i<e;i++)g[i]=d[i].style.cssText,d[i].style.setProperty?d[i].style.setProperty("display","block","important"):d[i].style.cssText+=";display: block !important",d[i].style.height="0",d[i].style.overflow="hidden",d[i].style.visibility="hidden",c(d[i]);h=a[b];for(var j=0;j<e;j++)d[j].style.cssText=g[j],c(d[j])}return h}function h(a,b){var c=parseFloat(a);return Number.isNaN(c)?b:c}function i(a){return a.charAt(0).toUpperCase()+a.substr(1)}function j(b,e){if(this.$window=a(window),this.$document=a(document),this.$element=a(b),this.options=a.extend({},n,e),this.polyfill=this.options.polyfill,this.orientation=this.$element[0].getAttribute("data-orientation")||this.options.orientation,this.onInit=this.options.onInit,this.onSlide=this.options.onSlide,this.onSlideEnd=this.options.onSlideEnd,this.DIMENSION=o.orientation[this.orientation].dimension,this.DIRECTION=o.orientation[this.orientation].direction,this.DIRECTION_STYLE=o.orientation[this.orientation].directionStyle,this.COORDINATE=o.orientation[this.orientation].coordinate,this.polyfill&&m)return!1;this.identifier="js-"+k+"-"+l++,this.startEvent=this.options.startEvent.join("."+this.identifier+" ")+"."+this.identifier,this.moveEvent=this.options.moveEvent.join("."+this.identifier+" ")+"."+this.identifier,this.endEvent=this.options.endEvent.join("."+this.identifier+" ")+"."+this.identifier,this.toFixed=(this.step+"").replace(".","").length-1,this.$fill=a('<div class="'+this.options.fillClass+'" />'),this.$handle=a('<div class="'+this.options.handleClass+'" />'),this.$range=a('<div class="'+this.options.rangeClass+" "+this.options[this.orientation+"Class"]+'" id="'+this.identifier+'" />').insertAfter(this.$element).prepend(this.$fill,this.$handle),this.$element.css({position:"absolute",width:"1px",height:"1px",overflow:"hidden",opacity:"0"}),this.handleDown=a.proxy(this.handleDown,this),this.handleMove=a.proxy(this.handleMove,this),this.handleEnd=a.proxy(this.handleEnd,this),this.init();var f=this;this.$window.on("resize."+this.identifier,d(function(){c(function(){f.update(!1,!1)},300)},20)),this.$document.on(this.startEvent,"#"+this.identifier+":not(."+this.options.disabledClass+")",this.handleDown),this.$element.on("change."+this.identifier,function(a,b){if(!b||b.origin!==f.identifier){var c=a.target.value,d=f.getPositionFromValue(c);f.setPosition(d)}})}Number.isNaN=Number.isNaN||function(a){return"number"==typeof a&&a!==a};var k="rangeslider",l=0,m=b(),n={polyfill:!0,orientation:"horizontal",rangeClass:"rangeslider",disabledClass:"rangeslider--disabled",activeClass:"rangeslider--active",horizontalClass:"rangeslider--horizontal",verticalClass:"rangeslider--vertical",fillClass:"rangeslider__fill",handleClass:"rangeslider__handle",startEvent:["mousedown","touchstart","pointerdown"],moveEvent:["mousemove","touchmove","pointermove"],endEvent:["mouseup","touchend","pointerup"]},o={orientation:{horizontal:{dimension:"width",direction:"left",directionStyle:"left",coordinate:"x"},vertical:{dimension:"height",direction:"top",directionStyle:"bottom",coordinate:"y"}}};return j.prototype.init=function(){this.update(!0,!1),this.onInit&&"function"==typeof this.onInit&&this.onInit()},j.prototype.update=function(a,b){a=a||!1,a&&(this.min=h(this.$element[0].getAttribute("min"),0),this.max=h(this.$element[0].getAttribute("max"),100),this.value=h(this.$element[0].value,Math.round(this.min+(this.max-this.min)/2)),this.step=h(this.$element[0].getAttribute("step"),1)),this.handleDimension=g(this.$handle[0],"offset"+i(this.DIMENSION)),this.rangeDimension=g(this.$range[0],"offset"+i(this.DIMENSION)),this.maxHandlePos=this.rangeDimension-this.handleDimension,this.grabPos=this.handleDimension/2,this.position=this.getPositionFromValue(this.value),this.$element[0].disabled?this.$range.addClass(this.options.disabledClass):this.$range.removeClass(this.options.disabledClass),this.setPosition(this.position,b)},j.prototype.handleDown=function(a){if(a.preventDefault(),this.$document.on(this.moveEvent,this.handleMove),this.$document.on(this.endEvent,this.handleEnd),this.$range.addClass(this.options.activeClass),!((" "+a.target.className+" ").replace(/[\n\t]/g," ").indexOf(this.options.handleClass)>-1)){var b=this.getRelativePosition(a),c=this.$range[0].getBoundingClientRect()[this.DIRECTION],d=this.getPositionFromNode(this.$handle[0])-c,e="vertical"===this.orientation?this.maxHandlePos-(b-this.grabPos):b-this.grabPos;this.setPosition(e),b>=d&&b<d+this.handleDimension&&(this.grabPos=b-d)}},j.prototype.handleMove=function(a){a.preventDefault();var b=this.getRelativePosition(a),c="vertical"===this.orientation?this.maxHandlePos-(b-this.grabPos):b-this.grabPos;this.setPosition(c)},j.prototype.handleEnd=function(a){a.preventDefault(),this.$document.off(this.moveEvent,this.handleMove),this.$document.off(this.endEvent,this.handleEnd),this.$range.removeClass(this.options.activeClass),this.$element.trigger("change",{origin:this.identifier}),this.onSlideEnd&&"function"==typeof this.onSlideEnd&&this.onSlideEnd(this.position,this.value)},j.prototype.cap=function(a,b,c){return a<b?b:a>c?c:a},j.prototype.setPosition=function(a,b){var c,d;void 0===b&&(b=!0),c=this.getValueFromPosition(this.cap(a,0,this.maxHandlePos)),d=this.getPositionFromValue(c),this.$fill[0].style[this.DIMENSION]=d+this.grabPos+"px",this.$handle[0].style[this.DIRECTION_STYLE]=d+"px",this.setValue(c),this.position=d,this.value=c,b&&this.onSlide&&"function"==typeof this.onSlide&&this.onSlide(d,c)},j.prototype.getPositionFromNode=function(a){for(var b=0;null!==a;)b+=a.offsetLeft,a=a.offsetParent;return b},j.prototype.getRelativePosition=function(a){var b=i(this.COORDINATE),c=this.$range[0].getBoundingClientRect()[this.DIRECTION],d=0;return"undefined"!=typeof a.originalEvent["client"+b]?d=a.originalEvent["client"+b]:a.originalEvent.touches&&a.originalEvent.touches[0]&&"undefined"!=typeof a.originalEvent.touches[0]["client"+b]?d=a.originalEvent.touches[0]["client"+b]:a.currentPoint&&"undefined"!=typeof a.currentPoint[this.COORDINATE]&&(d=a.currentPoint[this.COORDINATE]),d-c},j.prototype.getPositionFromValue=function(a){var b,c;return b=(a-this.min)/(this.max-this.min),c=Number.isNaN(b)?0:b*this.maxHandlePos},j.prototype.getValueFromPosition=function(a){var b,c;return b=a/(this.maxHandlePos||1),c=this.step*Math.round(b*(this.max-this.min)/this.step)+this.min,Number(c.toFixed(this.toFixed))},j.prototype.setValue=function(a){a===this.value&&""!==this.$element[0].value||this.$element.val(a).trigger("input",{origin:this.identifier})},j.prototype.destroy=function(){this.$document.off("."+this.identifier),this.$window.off("."+this.identifier),this.$element.off("."+this.identifier).removeAttr("style").removeData("plugin_"+k),this.$range&&this.$range.length&&this.$range[0].parentNode.removeChild(this.$range[0])},a.fn[k]=function(b){var c=Array.prototype.slice.call(arguments,1);return this.each(function(){var d=a(this),e=d.data("plugin_"+k);e||d.data("plugin_"+k,e=new j(this,b)),"string"==typeof b&&e[b].apply(e,c)})},"rangeslider.js is available in jQuery context e.g $(selector).rangeslider(options);"});
var searchHandler;

(function ($) {
    "use strict";
    var SearchHandler = function () {
        var self = this;
        this.apiUrl = './api.json.html';
        this.response = {
            "results": []
        };

        this.resultTpl = '<div class="search-form-block"> <div class="search-form-category"><h3>{{headingTitle}}</h3> <span>Au fost găsite <strong><span class="count">{{resultsCount}}</span> rezultate</strong></span> </div> <div class="search-form-results-list"> <ul></ul> </div> </div>';
        this.resultListTpl = '<li><a href="{{resultUrl}}">{{resultTitle}}</a></li>';

        this.allResults = [];

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.searchContent = $('.search-content').first();
            this.searchContentInput = this.searchContent.find('input');
            this.searchResultsWrapper = $('.search-results-wrapper').first();
            this.showMoreBt = this.searchResultsWrapper.find('.search-show-more');
        };

        this.handleEvents = function () {
            // draw on key down
            this.searchContentInput.on('keyup', function () {
                console.log($(this).val());
                self.searchContent.addClass('populated');
                self.ajaxHandler();
            });
        };

        this.ajaxHandler = function () {
            $.ajax({
                url: this.apiUrl,
                method: 'GET',
                dataType: 'json',
                success: function (response) {
                    self.response = response;
                    self.searchDraw();
                }
            });
        };

        this.searchDraw = function () {
            this.allResults.forEach(function (result) {
                result.remove();
            });

            this.allResults = [];

            var responseResults = this.response.results;
            responseResults.forEach(function (result) {

                var resultsTplParsed = self.resultTpl
                    .replace('{{headingTitle}}', result.title)
                    .replace('{{resultsCount}}', result.articles.length);
                var resultsContainer = $(resultsTplParsed);

                result.articles.forEach(function (article) {
                    var resultListTplParsed = self.resultListTpl
                        .replace('{{resultUrl}}', article.url)
                        .replace('{{resultTitle}}', article.title);
                    var listContainer = $(resultListTplParsed);
                    resultsContainer.find('ul').append(listContainer)
                });

                resultsContainer.insertBefore(self.showMoreBt);

                self.allResults.push(resultsContainer);
            });
        };
    };

    searchHandler = new SearchHandler();

    $(document).ready(function () {
        searchHandler.ready();
    });
})(jQuery);
var simulatorEVHandler;

(function ($) {
    "use strict";
    var SimulatorEVHandler = function () {
        var self = this;

        // Vouchere vacanta
        this.impozitPeVenitulSalarial = 0.1;
        this.impozitPeVenitulSalarialEV = 0;
        this.valoareNetaVouchereVacanta = 0;
        this.impozitPeVenitulSalarialValoare = 0;
        this.valoareImpozabilaEV = 0;
        this.taxeSocialeSalarialeProcentEV = 0;
        this.taxeSocialeSalarialeEV = 0;
        this.valoareSalarialaBrutaEV = 0;
        this.taxeSocialePatronaleMinimeProcentEV = 0;
        this.taxeSocialePatronaleMinimeEV = 0;
        this.totalCheltuieliVouchereVacanta = 0;

        // Suma acordata in bani
        this.valoareCheltuitaPerSalariatEV = 0;
        this.impozitPeVenitulSalarialBaniEV = 0;
        this.valoareSumaNetaEV = 0;
        this.impozitPeVenitulSalarialValoareBani = 0;
        this.valoareImpozabilaEVBani = 0;
        this.taxeSocialeSalarialeProcentEVbani = 0.35;
        this.taxeSocialeSalarialeEVbani = 0;
        this.valoareSalarialaBrutaEVBani = 0;
        this.taxeSocialePatronaleMinimeProcentEVBani = 0.0225;
        this.taxeSocialePatronaleMinimeBaniEV = 0;
        this.totalCheltuieliLunareMinimeEV = 0;
        this.economieLunaraRealizataEV = 0;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.root = $('html, body');
            this.ticheteCadou = $('.tichete-cadou');
            this.sumRangeEV = $('#sumRangeEV');
            this.sumValueEV = $('#sumValueEV');
            this.noEmployeesRangeEV = $('#noEmployeesRangeEV');
            this.noEmployeesValueEV = $('#noEmployeesValueEV');
            this.valueEltEV = $('.value');

        };

        this.handleEvents = function () {

            if (true) {

                // Init tbe economy Gift simulator
                this.simulatorGiftEconomy();

                // init "Suma acordata" range slider
                this.initRangeSlider(this.sumRangeEV, this.sumValueEV);
                // init "Numarul de angajati slider"
                this.initRangeSlider(this.noEmployeesRangeEV, this.noEmployeesValueEV);

                /**
                 * Loop through every input
                 * and validate if the value entered is within the set range
                 */
                this.valueEltEV.each(function (index, item) {
                    $(item).on('change', function () {
                        var elt = $(this);
                        var max = $(item).attr('max');
                        self.validateMax(elt, max);
                    });
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.sumValueEV.on('change', function () {
                    var sumCurrentVal = $(this).val();
                    self.sumRangeEV.val(sumCurrentVal).change();
                    self.simulatorGiftEconomy();
                });

                /**
                 * Listen to change event
                 * 1. Update the range slider
                 * 2. Update the simulator values
                 */
                this.noEmployeesValueEV.on('change', function () {
                    var noCurrentVal = $(this).val();
                    self.noEmployeesRangeEV.val(noCurrentVal).change();
                    self.simulatorGiftEconomy();
                });

            }
        };

        /**
         * Function to validate if the value entered is within the set range
         * @param input
         * @param max
         */
        this.validateMax = function (input, max) {
            var value = input.val();
            if (parseInt(value) > parseInt(max)) {
                input.addClass('error');
            } else {
                input.removeClass('error');
            }
        };

        /**
         * Function to init the range slider with predefined options
         * @param parent
         * @param input
         */
        this.initRangeSlider = function (parent, input) {
            parent.rangeslider({

                // Feature detection the default is `true`.
                // Set this to `false` if you want to use
                // the polyfill also in Browsers which support
                // the native <input type="range"> element.
                polyfill: false,

                // Default CSS classes
                rangeClass: 'rangeslider',
                disabledClass: 'rangeslider--disabled',
                horizontalClass: 'rangeslider--horizontal',
                verticalClass: 'rangeslider--vertical',
                fillClass: 'rangeslider__fill',
                handleClass: 'rangeslider__handle',

                // Callback function
                onSlide: function (position, value) {
                    input.val(value);
                    self.simulatorGiftEconomy();
                }
            });
        };

        /**
         * Function that updates all the calculations values from
         * Economy Gift Simulator
         */
        this.simulatorGiftEconomy = function () {
            var amount = parseInt(this.sumValueEV.val());
            var noOfEmployees = parseInt(this.noEmployeesValueEV.val());

            this.valoareImpozabilaEV = amount;
            this.impozitPeVenitulSalarialEV = this.impozitPeVenitulSalarial * this.valoareImpozabilaEV;
            this.valoareNetaVouchereVacanta = this.valoareImpozabilaEV - this.impozitPeVenitulSalarialEV;
            this.impozitPeVenitulSalarialValoare = this.valoareNetaVouchereVacanta / (1 - this.impozitPeVenitulSalarial) - this.valoareNetaVouchereVacanta;
            this.valoareImpozabilaEV = this.impozitPeVenitulSalarialValoare + this.valoareNetaVouchereVacanta;
            this.taxeSocialeSalarialeEV = this.valoareImpozabilaEV / (1 - this.taxeSocialeSalarialeProcentEV) - this.valoareImpozabilaEV;
            this.valoareSalarialaBrutaEV = this.taxeSocialeSalarialeEV + this.valoareImpozabilaEV;
            this.taxeSocialePatronaleMinimeEV = this.valoareSalarialaBrutaEV * this.taxeSocialePatronaleMinimeProcentEV;
            this.totalCheltuieliVouchereVacanta = this.taxeSocialePatronaleMinimeEV + this.valoareSalarialaBrutaEV;

            // Suma acordata in bani
            this.valoareCheltuitaPerSalariatEV = amount;
            this.impozitPeVenitulSalarialBaniEV = this.impozitPeVenitulSalarial * this.valoareCheltuitaPerSalariatEV;
            this.valoareSumaNetaEV = this.valoareCheltuitaPerSalariatEV - this.impozitPeVenitulSalarialBaniEV;
            this.impozitPeVenitulSalarialValoareBani = this.valoareSumaNetaEV / (1 - this.impozitPeVenitulSalarial) - this.valoareSumaNetaEV;
            this.valoareImpozabilaEVBani = this.impozitPeVenitulSalarialValoareBani + this.valoareSumaNetaEV;
            this.taxeSocialeSalarialeEVbani = this.valoareImpozabilaEVBani/(1-this.taxeSocialeSalarialeProcentEVbani)-this.valoareImpozabilaEVBani;
            this.valoareSalarialaBrutaEVBani = this.taxeSocialeSalarialeEVbani + this.valoareImpozabilaEVBani;
            this.taxeSocialePatronaleMinimeBaniEV = this.valoareSalarialaBrutaEVBani * this.taxeSocialePatronaleMinimeProcentEVBani;
            this.totalCheltuieliLunareMinimeEV = this.taxeSocialePatronaleMinimeBaniEV + this.valoareSalarialaBrutaEVBani;

            // Economie lunara realizata / angajat
            this.economieLunaraRealizataEV = parseFloat(this.totalCheltuieliLunareMinimeEV - this.totalCheltuieliVouchereVacanta).toFixed(2);

            // update the HTML elements
            $('#totalCostEV').text((parseFloat(this.totalCheltuieliVouchereVacanta) * noOfEmployees).toFixed(2));
            $('#totalEconomyEV').text((this.economieLunaraRealizataEV * noOfEmployees).toFixed(2));
        }
    };

    simulatorEVHandler = new SimulatorEVHandler();

    $(document).ready(function () {
        simulatorEVHandler.ready();
    });
})(jQuery);

var sliderColabs;

(function ($) {
    "use strict";
    var SliderColabs = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.slickColabs = $('.slick-colabs');
        };

        this.handleEvents = function () {

            this.slickColabs.slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: true,
                prevArrow: "<img class='prev-arrow' src='../images/arrow-slider-left.png' alt='' />",
                nextArrow: "<img class='next-arrow' src='../images/arrow-slider-right.png' alt='' />",
                mobileFirst:true,
                responsive: [
                    {
                        breakpoint: 640,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 5,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

        };
    };

    sliderColabs = new SliderColabs();

    $(document).ready(function () {
        sliderColabs.ready();
    });
})(jQuery);
var specialOfferHandler;

(function ($) {
    "use strict";
    var SpecialOfferHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.wrapperFilter = $(".wrapper-filter");
            this.topNavBar = $(".top-navbar");
        };

        this.handleEvents = function () {

            // var topOffset = 0;
            // var $window = $(window),
            //     distance = this.wrapperFilter.offset().top;

            // $window.scroll(function() {
            //     if($window.width() < 768){
            //         topOffset = $(".phone-mobile").height();
            //     }else {
            //         topOffset = self.topNavBar.height();
            //     }
            //
            //     if ( $window.scrollTop() >= (distance - topOffset)) {
            //         self.wrapperFilter.addClass("sticky");
            //         self.wrapperFilter.css('top', topOffset);
            //     }else {
            //         self.wrapperFilter.removeClass("sticky");
            //     }
            // });


            // var stickyTop = this.wrapperFilter.offset().top;
            //
            // $(window).on( 'scroll', function(){
            //     if ($(window).scrollTop() >= stickyTop) {
            //         self.wrapperFilter.addClass("sticky");
            //     } else {
            //         self.wrapperFilter.removeClass("sticky");
            //     }
            // });
        };
    };

    specialOfferHandler = new SpecialOfferHandler();

    $(document).ready(function () {
        specialOfferHandler.ready();
    });
})(jQuery);
var ticketEconomyHandler;

(function ($) {
    "use strict";
    var TicketEconomyHandler = function () {
        var self = this;

        this.nrSalariati = 10;
        this.zileLucratoare = 22;

        this.valoareTichet = 15.18;
        this.nrSalariati = 0;
        this.zileLucratoare = 0;
        this.impozitVenitProcent = 0.10;

        this.impozitVenit = 0;
        this.valoareImpozabila = 0;
        this.valoareaNeta = 0;

        this.impozitPeVenitSalarialProcent = 0.10;
        this.bonusImpozitVenitSalarial = 0;
        this.sumaImpozitVenitSalarial = 0;
        this.bonusValoareImpozabila = 0;
        this.sumaValoareImpozabila = 0;

        this.bonusValoareSalarialaBruta = 0;
        this.bonusTaxeSocialePatronaleProcent = 0;
        this.bonusTaxeSocialePatronale = 0;
        this.bonusTotalCheltuieliLunare = 0;

        this.sumaTaxeSocialeSalarialeProcent = 0.35;
        this.sumaTaxeSocialePatronaleMinimeProcent = 0.0225;
        this.sumaTaxeSocialeSalariale = 0;
        this.sumaValoareSalarialaBruta = 0;
        this.sumaTaxeSocialePatronaleMinime = 0;
        this.sumaTotalCheltuieliLunareMinime = 0;

        this.economieLunaraRealizata = 0;
        this.economieLunaraTaxeSociale = 0;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
            this.handleForm();
        };

        this.handleDOM = function () {
            this.ticketEconomyCalculator = $('#ticketEconomyCalculator');
            this.ticketEconomyPage = $('.ticket-economy');

            this.nrSalariatiInput = this.ticketEconomyCalculator.find('#nrSalariati');
            this.nrZileInput = this.ticketEconomyCalculator.find('#zileLucratoare');

            this.economyResults = this.ticketEconomyPage.find('.economy-results');
            this.cheltuieliLunareElt = this.economyResults.find('.total-value').first();
            this.valoareImpozabilaElt = this.economyResults.find('.tax .total-value').first();
            this.economyResultsValue = this.ticketEconomyPage.find('.economy-results .value').first();
        };

        this.handleEvents = function () {
            if (this.ticketEconomyCalculator.length != 0) {
                this.ticketEconomyCalculator.validate({
                    rules: {
                        nrSalariati: {
                            required: true,
                            min: 1,
                            max: 10000
                        },
                        zileLucratoare: {
                            required: true,
                            min: 1,
                            max: 23
                        }
                    },
                    messages: {
                        nrSalariati: {
                            required: 'Obligatoriu',
                            min: 'Minim 1 salariat',
                            max: 'Maxim 10000 salariați'
                        },
                        zileLucratoare: {
                            required: 'Obligatoriu',
                            min: 'Minim 1 zi',
                            max: 'Maxim 23 de zile'
                        }
                    },
                    submitHandler: function (form, event) {
                        event.preventDefault();

                        self.nrSalariati = parseInt($('#nrSalariati').val());
                        self.zileLucratoare = parseInt($('#zileLucratoare').val());

                        self.handleForm();
                    }
                });
            }

            if (this.ticketEconomyPage.length != 0) {
                /*this.submitForm.each(function () {
                    var btn = $(this);
                    btn.on('click', function (e) {
                        e.preventDefault();
                        self.edenredTicketRestaurantForm.submit();
                        self.edenredTicketRestaurantForm.animate({scrollTop: 0}, 800);
                    });
                });*/
            }
        };

        this.handleForm = function () {

            if (this.nrSalariati) {
                this.nrSalariatiInput.val(this.nrSalariati);
                this.nrZileInput.val(this.zileLucratoare);
            } else {
                this.nrSalariati = 10;
                this.zileLucratoare = 22;
            }

            this.valoareImpozabila = this.valoareTichet * this.nrSalariati * this.zileLucratoare;
            this.impozitVenit = this.impozitVenitProcent * this.valoareImpozabila;
            this.valoareaNeta = this.valoareImpozabila - this.impozitVenit;

            this.bonusImpozitVenitSalarial = this.impozitVenit;
            this.sumaImpozitVenitSalarial = this.impozitVenit;
            this.bonusValoareImpozabila = this.valoareaNeta + this.impozitVenit;
            this.sumaValoareImpozabila =  this.valoareaNeta + this.impozitVenit;

            this.bonusValoareSalarialaBruta = this.valoareaNeta + this.impozitVenit;
            this.bonusTaxeSocialePatronale = this.bonusTaxeSocialePatronaleProcent * this.bonusTaxeSocialePatronale;
            this.bonusTotalCheltuieliLunare = this.bonusTaxeSocialePatronale + this.bonusValoareSalarialaBruta;
            this.valoareImpozabila = this.impozitVenit + this.valoareaNeta;
            this.sumaTaxeSocialeSalariale = this.valoareImpozabila / (1 - this.sumaTaxeSocialeSalarialeProcent) - this.valoareImpozabila;
            this.sumaValoareSalarialaBruta = this.sumaTaxeSocialeSalariale + this.valoareImpozabila;
            this.sumaTaxeSocialePatronaleMinime = this.sumaValoareSalarialaBruta * this.sumaTaxeSocialePatronaleMinimeProcent;
            this.sumaTotalCheltuieliLunareMinime = this.sumaTaxeSocialePatronaleMinime + this.sumaValoareSalarialaBruta;
            this.economieLunaraRealizata = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;
            this.economieLunaraTaxeSociale = 100 * (this.sumaTaxeSocialeSalarialeProcent + this.sumaTaxeSocialePatronaleMinimeProcent);

            var remainingValue = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;

            // update results
            // this.taxableValue.text(this.valoareImpozabila.toFixed(2));
            // this.taxableGood.text(remainingValue.toFixed(2));
            // this.taxableBad.text(this.sumaTotalCheltuieliLunareMinime.toFixed(2));

            this.cheltuieliLunareElt.text(this.valoareImpozabila.toFixed(2));
            this.valoareImpozabilaElt.text(this.valoareImpozabila.toFixed(2));
            this.economyResultsValue.text(remainingValue.toFixed(2));
        };

        this.roundValue = function (value) {
            return (Math.round(value * 100) / 100).toFixed(2);
        };
    };

    ticketEconomyHandler = new TicketEconomyHandler();

    $(document).ready(function () {
        ticketEconomyHandler.ready();
    });
})(jQuery);
var ticketRestaurantHandler;

(function ($) {
    "use strict";
    var TicketRestaurantHandler = function () {
        var self = this;

        this.valoareTichet = 15.18;
        this.nrSalariati = 0;
        this.zileLucratoare = 0;
        this.impozitVenitProcent = 0.10;

        this.impozitVenit = 0;
        this.valoareImpozabila = 0;
        this.valoareaNeta = 0;

        this.impozitPeVenitSalarialProcent = 0.10;
        this.bonusImpozitVenitSalarial = 0;
        this.sumaImpozitVenitSalarial = 0;
        this.bonusValoareImpozabila = 0;
        this.sumaValoareImpozabila = 0;

        this.bonusValoareSalarialaBruta = 0;
        this.bonusTaxeSocialePatronaleProcent = 0;
        this.bonusTaxeSocialePatronale = 0;
        this.bonusTotalCheltuieliLunare = 0;

        this.sumaTaxeSocialeSalarialeProcent = 0.35;
        this.sumaTaxeSocialePatronaleMinimeProcent = 0.0225;
        this.sumaTaxeSocialeSalariale = 0;
        this.sumaValoareSalarialaBruta = 0;
        this.sumaTaxeSocialePatronaleMinime = 0;
        this.sumaTotalCheltuieliLunareMinime = 0;

        this.economieLunaraRealizata = 0;
        this.economieLunaraTaxeSociale = 0;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.edenredTicketRestaurant = $('#edenredTicketRestaurant');
            this.edenredTicketRestaurantCalculator = $('.e-t-r-calculator');
            this.taxableValue = this.edenredTicketRestaurantCalculator.find('.taxable-value p').find('.value').first();
            this.taxableGood = this.edenredTicketRestaurantCalculator.find('.taxable-results .good').find('.value').first();
            this.taxableBad = this.edenredTicketRestaurantCalculator.find('.taxable-results .bad').find('.value').first();

            this.edenredTicketRestaurantPage = $('.edenred-ticket-restaurant');
            this.submitForm = $('.submit-form');
            this.edenredTicketRestaurantForm = $('#edenred-ticket-restaurant');
            this.qty = $('.quantity');
        };

        this.handleEvents = function () {
            if (this.edenredTicketRestaurant.length != 0) {
                this.edenredTicketRestaurant.validate({
                    rules: {
                        nrSalariati: {
                            required: true,
                            min: 1,
                            max: 10000
                        },
                        zileLucratoare: {
                            required: true,
                            min: 1,
                            max: 23
                        }
                    },
                    messages: {
                        nrSalariati: {
                            required: 'Introdu numărul de salariați',
                            min: 'Minim 1 salariat',
                            max: 'Maximi 10000 salariați'
                        },
                        zileLucratoare: {
                            required: 'Introdu numărul de zile lucrătoare',
                            min: 'Minim 1 zi',
                            max: 'Maxim 23 de zile'
                        }
                    },
                    errorPlacement: function (error, element) {
                        error.insertBefore(element);
                    },
                    submitHandler: function (form, event) {
                        event.preventDefault();

                        self.nrSalariati = parseInt($('#nrSalariati').val());
                        self.zileLucratoare = parseInt($('#zileLucratoare').val());

                        self.handleForm();
                    }
                })

                this.qty.each(function () {
                    var spinner = $(this),
                        input = spinner.find('input[type="number"]'),
                        btnUp = spinner.find('.quantity-up'),
                        btnDown = spinner.find('.quantity-down'),
                        min = input.attr('min'),
                        max = input.attr('max');

                    btnUp.click(function() {
                        if (input.val() == "") {
                            var oldValue = 0;
                        } else {
                            var oldValue = parseFloat(input.val());
                        }
                        if (oldValue >= max) {
                            var newVal = oldValue;
                        } else {
                            var newVal = oldValue + 1;
                        }
                        spinner.find("input").val(newVal);
                        spinner.find("input").trigger("change");
                    });

                    btnDown.click(function() {
                        if (input.val() == "") {
                            var oldValue = 1;
                        } else {
                            var oldValue = parseFloat(input.val());
                        }
                        if (oldValue <= min) {
                            var newVal = oldValue;
                        } else {
                            var newVal = oldValue - 1;
                        }
                        spinner.find("input").val(newVal);
                        spinner.find("input").trigger("change");
                    });

                    input.on('change keyup', function () {
                        var val = $(this).val();

                        if (val.length == 5) {
                        } else if (val.length == 4) {
                        } else if (val.length == 3) {
                        } else if (val.length == 2) {
                        } else {
                        }
                    });
                })
            }

            if (this.edenredTicketRestaurantPage.length != 0) {
                this.submitForm.each(function () {
                    var btn = $(this);
                    btn.on('click', function (e) {
                        e.preventDefault();
                        self.edenredTicketRestaurantForm.submit();
                        self.edenredTicketRestaurantForm.animate({scrollTop: 0}, 800);
                    });
                });
            }
        };

        this.handleForm = function () {
            this.valoareImpozabila = this.valoareTichet * this.nrSalariati * this.zileLucratoare;
            this.impozitVenit = this.impozitVenitProcent * this.valoareImpozabila;
            this.valoareaNeta = this.valoareImpozabila - this.impozitVenit;

            this.bonusImpozitVenitSalarial = this.impozitVenit;
            this.sumaImpozitVenitSalarial = this.impozitVenit;
            this.bonusValoareImpozabila = this.valoareaNeta + this.impozitVenit;
            this.sumaValoareImpozabila =  this.valoareaNeta + this.impozitVenit;

            this.bonusValoareSalarialaBruta = this.valoareaNeta + this.impozitVenit;
            this.bonusTaxeSocialePatronale = this.bonusTaxeSocialePatronaleProcent * this.bonusTaxeSocialePatronale;
            this.bonusTotalCheltuieliLunare = this.bonusTaxeSocialePatronale + this.bonusValoareSalarialaBruta;
            this.valoareImpozabila = this.impozitVenit + this.valoareaNeta;
            this.sumaTaxeSocialeSalariale = this.valoareImpozabila / (1 - this.sumaTaxeSocialeSalarialeProcent) - this.valoareImpozabila;
            this.sumaValoareSalarialaBruta = this.sumaTaxeSocialeSalariale + this.valoareImpozabila;
            this.sumaTaxeSocialePatronaleMinime = this.sumaValoareSalarialaBruta * this.sumaTaxeSocialePatronaleMinimeProcent;
            this.sumaTotalCheltuieliLunareMinime = this.sumaTaxeSocialePatronaleMinime + this.sumaValoareSalarialaBruta;
            this.economieLunaraRealizata = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;
            this.economieLunaraTaxeSociale = 100 * (this.sumaTaxeSocialeSalarialeProcent + this.sumaTaxeSocialePatronaleMinimeProcent);

            var remainingValue = this.sumaTotalCheltuieliLunareMinime - this.bonusTotalCheltuieliLunare;

            // update results
            this.taxableValue.text(this.valoareImpozabila.toFixed(2));
            this.taxableGood.text(remainingValue.toFixed(2));
            this.taxableBad.text(this.sumaTotalCheltuieliLunareMinime.toFixed(2));
        };

        this.roundValue = function (value) {
            return (Math.round(value * 100) / 100).toFixed(2);
        };
    };

    ticketRestaurantHandler = new TicketRestaurantHandler();

    $(document).ready(function () {
        ticketRestaurantHandler.ready();
    });
})(jQuery);
var timelineHandler;

(function ($) {
    "use strict";
    var TimelineHandler = function () {
        var self = this;

        // Indexul initial de desenare (s-ar putea sa nu fie 0)
        this.currentTimelineIndex = 0;

        this.ready = function () {
            this.handleDOM();
            this.getTimelineLiWidth();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.timelineBlock = $('.timeline-block');
            this.timelineYears = this.timelineBlock.find('.years-list');
            this.timelineYear = this.timelineYears.find('.year');
            this.timelineCarouselContainer = $('.timeline-carousel-container');
            this.nextButton = this.timelineBlock.find(".next");
            this.prevButton = this.timelineBlock.find(".previous");
            this.yearsListScrollContainer = this.timelineBlock.find('.scroll-div').first();
        };

        this.handleEvents = function () {
            if (this.timelineBlock.length > 0) {
                // Get li width on resize
                $(window).resize(function () {
                    self.getTimelineLiWidth();
                });

                // Handle display
                this.timelineYear.each(function () {
                    if ($(this).find("li").length > 3) {
                        $(this).addClass("large");
                    }
                });

                // Initial activation
                self.activateTimelineYear();

                // Timeline element click
                self.timelineYear.on('click', function () {
                    var index = $(this).attr('data-index');
                    self.currentTimelineIndex = parseInt(index);
                    self.activateTimelineYear();
                });

                // nextButton
                this.nextButton.on("click", function () {
                    self.handleNext();
                });

                // prevButton
                this.prevButton.on("click", function () {
                    self.handlePrev();
                });
            }
            if (this.yearsListScrollContainer.length > 0) {
                this.yearsListScrollContainer.mCustomScrollbar({
                    axis: "x",
                    theme: "dark-thin",
                    autoExpandScrollbar: true,
                    advanced: {autoExpandHorizontalScroll: true}
                });
            }
        };

        this.activateTimelineYear = function () {
            // Toggle active class
            this.timelineYear.removeClass("active");
            var currentYear = this.timelineYear.eq(this.currentTimelineIndex);
            currentYear.addClass("active");

            var scrollWidth = this.yearsListScrollContainer.find("div").first().width();
            var fitsInScroller = Math.floor(scrollWidth / this.liWidth);
            if (this.currentTimelineIndex + fitsInScroller >= this.timelineYear.length) {
                $('.mCSB_container').animate({
                    left: "-" + (this.timelineYears.width() - scrollWidth)
                }, 300);
            } else {
                $('.mCSB_container').animate({
                    left: "-" + this.liWidth * this.currentTimelineIndex
                }, 300);
            }

            // Draw current year
            this.draw(currentYear);
        };

        this.draw = function (parent) {
            // Distrugere daca sliderul deja exista
            this.destroy();

            // Clonarea listei si salvarea intr-o variabila interna
            this.currentSlickUl = parent.find('ul').first().clone();

            // Apendare la container
            this.currentSlickUl.appendTo(this.timelineCarouselContainer);

            // Instantiere slick - cu optiuni
            self.drawCarousel();
        };

        this.destroy = function () {
            // Daca exista deja elementul clonat din alta parte
            if (this.currentSlickUl) {
                // Oprim slick-ul
                this.currentSlickUl.slick("unslick");

                // Distrugem elementul clonat
                this.currentSlickUl.remove();

                // Resetam variabila ca sa nu treaca de if-ul de mai sus
                this.currentSlickUl = null;
            }
        };

        this.handleNext = function () {
            this.currentTimelineIndex = (this.currentTimelineIndex + 1 >= this.timelineYear.length) ? this.currentTimelineIndex : this.currentTimelineIndex + 1;
            this.activateTimelineYear();
        };

        this.handlePrev = function () {
            this.currentTimelineIndex = (this.currentTimelineIndex <= 0) ? 0 : this.currentTimelineIndex - 1;
            this.activateTimelineYear();
        };

        this.drawCarousel = function () {
            this.currentSlickUl.slick({
                infinite: true,
                dots: false,
                speed: 500,
                arrows: true,
                slidesToShow: 3,
                slidesToScroll: 1,
                responsive: [
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1
                        }
                    }
                ]
            });
        };

        this.getTimelineLiWidth = function () {
            this.liWidth = this.timelineYear.first().outerWidth() + 5;
        }
    };

    timelineHandler = new TimelineHandler();

    $(document).ready(function () {
        timelineHandler.ready();
    });
})(jQuery);

var tooltipHandler;

(function ($) {
    "use strict";
    var TooltipHandler = function () {
        var self = this;

        this.ready = function () {
            this.handleDOM();
            this.handleEvents();
        };

        this.handleDOM = function () {
            this.infoLinks = layoutHandler.infoLinks.find('a');
        };

        this.handleEvents = function () {
            var settings = {
                aria: false,
                className: null,
                id: 'tipsy',
                delayIn: 0,
                delayOut: 0,
                fade: false,
                fadeInTime: 400,
                fadeOutTime: 400,
                shadow: false,
                shadowBlur: 8,
                shadowOpacity: 1,
                shadowSpread: 0,
                fallback: '',
                gravity: 'n',
                html: true,
                live: false,
                offset: 5,
                offsetLeft: -65,
                opacity: 1,
                title: 'title',
                trigger: 'interactive',
                theme: ''
            };

            if ($(window).width() >= 1280) {
                this.infoLinks.tipsy(settings);
            }

        };
    };

    tooltipHandler = new TooltipHandler();

    $(document).ready(function () {
        tooltipHandler.ready();
    });
})(jQuery);
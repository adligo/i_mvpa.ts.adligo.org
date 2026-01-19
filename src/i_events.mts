/**
 * Copyright 2026 Adligo Inc / Scott Morgan
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import {I_View} from "./i_view.mjs";

export interface I_ViewEvent<T> {
  /**
   * This is the JavaScript event from the DOM, however 
   * it will usually be wrapped by an adaptor to facilitate easy 
   * access Form or Other Data as needed.
   */
  get event(): T;
  
  /**
   * returns true if this instance has a name
   */
  get hasName(): boolean;
  
  /**
   * returns true if this instance has a view
   */
  get hasView(): boolean;
  /**
   * A optional name for the type of the event, which allows
   * fast case statements for presenters that handle multiple types of events
   */
  get name(): string;
  /**
   * This will always get the original raw JavaScript event object, it may
   * be the same as the event from the above accessor if the event<T> isn't wrapped.
   */
  get unwrap(): any;
  
  /**
   * The view / user interface that can be used by the presenter
   * to manipulate the view with out knowing about the actual browser environment
   * which allows seperation of concerns for testing.
   */
  get view(): I_View;
  /**
   * A convience to the view's id from the view method.
   */
  get viewId(): string;
  

}